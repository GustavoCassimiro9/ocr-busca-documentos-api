import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { execFile } from 'node:child_process';
import { mkdir, readdir, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { createWorker, OEM } from 'tesseract.js';
import { FilaService } from '../fila/fila.service.js';
import { MimeType } from './enums/mime-type.enum.js';
import { TipoArquivo } from './enums/tipo-arquivo.enum.js';
import { PaginaExtraida } from './models/pagina-extraida.model.js';

const executar = promisify(execFile);

@Injectable()
export class OcrService {
  private static readonly DPI_PDF = 150;
  private static readonly IDIOMA = 'por';
  private static readonly MIME_TYPES_IMAGEM: string[] = [
    MimeType.PNG,
    MimeType.JPEG,
    MimeType.BMP,
    MimeType.WEBP,
    MimeType.TIFF,
  ];

  private readonly pastaTemporaria: string;
  private readonly pastaModelos: string;

  constructor(
    private readonly filaService: FilaService,
    config: ConfigService,
  ) {
    this.pastaTemporaria = config.get<string>('TEMP_PATH', 'temp');
    this.pastaModelos = config.get<string>('TESSDATA_PATH', 'tessdata');
  }

  async enfileirar(arquivoId: number): Promise<void> {
    await this.filaService.adicionar(arquivoId);
  }

  identificarTipo(mimeType: string): TipoArquivo {
    if (mimeType === MimeType.TXT) {
      return TipoArquivo.TEXTO;
    }
    if (mimeType === MimeType.PDF) {
      return TipoArquivo.PDF;
    }
    if (OcrService.MIME_TYPES_IMAGEM.includes(mimeType)) {
      return TipoArquivo.IMAGEM;
    }
    throw new BadRequestException(`Tipo de arquivo não suportado: ${mimeType}`);
  }

  async extrairTexto(
    caminho: string,
    tipo: TipoArquivo,
    nomePasta: string,
  ): Promise<PaginaExtraida[]> {
    switch (tipo) {
      case TipoArquivo.TEXTO:
        return [{ pagina: 1, texto: await readFile(caminho, 'utf-8') }];
      case TipoArquivo.IMAGEM:
        return this.reconhecerImagens([caminho]);
      case TipoArquivo.PDF:
        return this.extrairTextoPdf(caminho, nomePasta);
    }
  }

  private async extrairTextoPdf(
    caminho: string,
    nomePasta: string,
  ): Promise<PaginaExtraida[]> {
    const pastaImagens = join(this.pastaTemporaria, nomePasta);
    await mkdir(pastaImagens, { recursive: true });

    try {
      const imagens = await this.converterPdfEmImagens(caminho, pastaImagens);

      return await this.reconhecerImagens(imagens);
    } finally {
      await rm(pastaImagens, { recursive: true, force: true });
    }
  }

  private async converterPdfEmImagens(
    caminho: string,
    pastaImagens: string,
  ): Promise<string[]> {
    await executar('pdftoppm', [
      '-r',
      String(OcrService.DPI_PDF),
      '-png',
      caminho,
      join(pastaImagens, 'pagina'),
    ]);

    const arquivos = await readdir(pastaImagens);

    return arquivos
      .filter((nome) => nome.endsWith('.png'))
      .sort((a, b) => this.numeroDaPagina(a) - this.numeroDaPagina(b))
      .map((nome) => join(pastaImagens, nome));
  }

  private numeroDaPagina(nomeImagem: string): number {
    return Number(nomeImagem.match(/(\d+)\.png$/)?.[1] ?? 0);
  }

  private async reconhecerImagens(
    imagens: string[],
  ): Promise<PaginaExtraida[]> {
    const worker = await createWorker(OcrService.IDIOMA, OEM.LSTM_ONLY, {
      langPath: this.pastaModelos,
      gzip: false,
      cacheMethod: 'none',
    });

    try {
      return await imagens.reduce<Promise<PaginaExtraida[]>>(
        async (paginasAnteriores, imagem, indice) => {
          const paginas = await paginasAnteriores;

          const resultado = await worker.recognize(imagem);
          return [
            ...paginas,
            { pagina: indice + 1, texto: resultado.data.text },
          ];
        },
        Promise.resolve([]),
      );
    } finally {
      await worker.terminate();
    }
  }
}
