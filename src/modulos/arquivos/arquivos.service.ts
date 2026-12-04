import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  OnModuleInit,
  StreamableFile,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createReadStream } from 'node:fs';
import { access, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { Pagina } from '../../common/models/pagina.model.js';
import { TextoUtil } from '../../common/utils/texto.util.js';
import { FilaService } from '../fila/fila.service.js';
import { TipoArquivo } from '../ocr/enums/tipo-arquivo.enum.js';
import { PaginaExtraida } from '../ocr/models/pagina-extraida.model.js';
import { OcrService } from '../ocr/ocr.service.js';
import { ArquivoRepository } from './arquivo.repository.js';
import { ListarArquivosDto } from './dto/listar-arquivos.dto.js';
import { Arquivo } from './entities/arquivo.entity.js';
import { DetalheArquivo } from './entities/detalhe-arquivo.entity.js';
import { ArquivoListagem } from './models/arquivo-listagem.model.js';
import { EstatisticaPagina } from './models/estatistica-pagina.model.js';
import { EstatisticaTotal } from './models/estatistica-total.model.js';
import { ArquivoStorageUtil } from './utils/arquivo-storage.util.js';
import { EstatisticaTextoUtil } from './utils/estatistica-texto.util.js';

@Injectable()
export class ArquivosService implements OnModuleInit {
  private readonly pastaUploads: string;

  constructor(
    private readonly arquivoRepository: ArquivoRepository,
    private readonly ocrService: OcrService,
    private readonly filaService: FilaService,
    config: ConfigService,
  ) {
    this.pastaUploads = config.get<string>('UPLOADS_PATH', 'uploads');
  }

  onModuleInit(): void {
    this.filaService.definirProcessador((arquivoId) =>
      this.processarArquivo(arquivoId),
    );
  }

  async listar(filtro: ListarArquivosDto): Promise<Pagina<ArquivoListagem>> {
    const [arquivos, total] = await this.arquivoRepository.listarPaginado(
      filtro.pagina,
      filtro.limite,
      filtro.tipo?.toLowerCase(),
      filtro.termo ? TextoUtil.normalizar(filtro.termo.trim()) : undefined,
    );

    return {
      itens: arquivos.map((arquivo) => ({
        id: arquivo.id,
        nome: arquivo.nome,
        tipo: arquivo.extensao,
        status: arquivo.fila?.status ?? null,
      })),
      total,
      pagina: filtro.pagina,
      limite: filtro.limite,
      totalPaginas: Math.ceil(total / filtro.limite),
    };
  }

  async buscarPorId(id: number): Promise<Arquivo> {
    const arquivo = await this.arquivoRepository.buscarComDetalhes(id);
    if (!arquivo) {
      throw new NotFoundException(`Arquivo ${id} não encontrado`);
    }
    return arquivo;
  }

  async criar(upload: Express.Multer.File): Promise<Arquivo> {
    if (!upload) {
      throw new BadRequestException('Envie um arquivo no campo "arquivo"');
    }

    this.ocrService.identificarTipo(upload.mimetype);
    const extensao = ArquivoStorageUtil.extrairExtensao(upload.originalname);
    const hash = ArquivoStorageUtil.gerarHash();
    const caminho = ArquivoStorageUtil.montarCaminho(
      this.pastaUploads,
      extensao,
      hash,
    );

    await mkdir(dirname(caminho), { recursive: true });
    await writeFile(caminho, upload.buffer);

    try {
      const arquivo = await this.arquivoRepository.save(
        this.arquivoRepository.create({
          nome: upload.originalname,
          mimeType: upload.mimetype,
          extensao,
          hash,
          caminho,
        }),
      );

      await this.ocrService.enfileirar(arquivo.id);

      return arquivo;
    } catch (erro) {
      await rm(caminho, { force: true });
      throw erro;
    }
  }

  async buscarEstatisticas(id: number): Promise<EstatisticaPagina[]> {
    if (!(await this.arquivoRepository.existsBy({ id }))) {
      throw new NotFoundException(`Arquivo ${id} não encontrado`);
    }

    const detalhes = await this.arquivoRepository.buscarEstatisticas(id);
    return detalhes.map((detalhe) => ({
      pagina: detalhe.pagina,
      totalPalavras: detalhe.totalPalavras,
      totalLinhas: detalhe.totalLinhas,
      palavrasFrequentes: detalhe.palavrasFrequentes ?? [],
    }));
  }

  async buscarEstatisticaTotal(id: number): Promise<EstatisticaTotal> {
    if (!(await this.arquivoRepository.existsBy({ id }))) {
      throw new NotFoundException(`Arquivo ${id} não encontrado`);
    }

    const detalhes = await this.arquivoRepository.buscarDetalhesParaTotal(id);
    const textoCompleto = detalhes
      .map((detalhe) => detalhe.textoNormalizado)
      .join(' ');

    return {
      totalPaginas: detalhes.length,
      totalPalavras: detalhes.reduce(
        (total, detalhe) => total + detalhe.totalPalavras,
        0,
      ),
      totalLinhas: detalhes.reduce(
        (total, detalhe) => total + detalhe.totalLinhas,
        0,
      ),
      palavrasFrequentes:
        EstatisticaTextoUtil.palavrasMaisFrequentes(textoCompleto),
    };
  }

  async buscarArquivoOriginal(id: number): Promise<StreamableFile> {
    const arquivo = await this.arquivoRepository.findOneBy({ id });
    if (!arquivo) {
      throw new NotFoundException(`Arquivo ${id} não encontrado`);
    }

    try {
      await access(arquivo.caminho);
    } catch {
      throw new NotFoundException(`Arquivo ${id} não encontrado no storage`);
    }

    return new StreamableFile(createReadStream(arquivo.caminho), {
      type: arquivo.mimeType,
      disposition: `inline; filename*=UTF-8''${encodeURIComponent(arquivo.nome)}`,
    });
  }

  async processarArquivo(arquivoId: number): Promise<void> {
    const arquivo = await this.buscarArquivoParaProcessar(arquivoId);
    const tipo = this.identificarTipoDoArquivo(arquivo);
    const paginas = await this.extrairTextoDoArquivo(arquivo, tipo);
    const detalhes = this.montarDetalhes(arquivo, paginas);
    await this.salvarDetalhes(arquivo, detalhes);
  }

  private async buscarArquivoParaProcessar(
    arquivoId: number,
  ): Promise<Arquivo> {
    let arquivo: Arquivo | null;
    try {
      arquivo = await this.arquivoRepository.findOneBy({ id: arquivoId });
    } catch (erro) {
      throw new InternalServerErrorException(
        `Falha ao buscar o arquivo ${arquivoId}`,
        { cause: erro },
      );
    }

    if (!arquivo) {
      throw new NotFoundException(`Arquivo ${arquivoId} não encontrado`);
    }
    return arquivo;
  }

  private identificarTipoDoArquivo(arquivo: Arquivo): TipoArquivo {
    try {
      return this.ocrService.identificarTipo(arquivo.mimeType);
    } catch (erro) {
      throw new InternalServerErrorException(
        `Falha ao identificar o tipo do arquivo ${arquivo.id}`,
        { cause: erro },
      );
    }
  }

  private async extrairTextoDoArquivo(
    arquivo: Arquivo,
    tipo: TipoArquivo,
  ): Promise<PaginaExtraida[]> {
    try {
      return await this.ocrService.extrairTexto(
        arquivo.caminho,
        tipo,
        arquivo.hash,
      );
    } catch (erro) {
      throw new InternalServerErrorException(
        `Falha ao extrair o texto do arquivo ${arquivo.id}`,
        { cause: erro },
      );
    }
  }

  private montarDetalhes(
    arquivo: Arquivo,
    paginas: PaginaExtraida[],
  ): DetalheArquivo[] {
    try {
      return paginas.map(({ pagina, texto }) => {
        const textoNormalizado = TextoUtil.normalizar(texto);

        return this.arquivoRepository.manager.create(DetalheArquivo, {
          pagina,
          texto,
          textoNormalizado,
          totalPalavras: EstatisticaTextoUtil.contarPalavras(texto),
          totalLinhas: EstatisticaTextoUtil.contarLinhas(texto),
          palavrasFrequentes:
            EstatisticaTextoUtil.palavrasMaisFrequentes(textoNormalizado),
        });
      });
    } catch (erro) {
      throw new InternalServerErrorException(
        `Falha ao calcular as estatísticas do arquivo ${arquivo.id}`,
        { cause: erro },
      );
    }
  }

  private async salvarDetalhes(
    arquivo: Arquivo,
    detalhes: DetalheArquivo[],
  ): Promise<void> {
    try {
      arquivo.detalhes = detalhes;
      await this.arquivoRepository.save(arquivo);
    } catch (erro) {
      throw new InternalServerErrorException(
        `Falha ao salvar os detalhes do arquivo ${arquivo.id}`,
        { cause: erro },
      );
    }
  }

  async deletar(id: number): Promise<void> {
    const arquivo = await this.buscarPorId(id);
    await this.arquivoRepository.remove(arquivo);
    await rm(arquivo.caminho, { force: true });
  }
}
