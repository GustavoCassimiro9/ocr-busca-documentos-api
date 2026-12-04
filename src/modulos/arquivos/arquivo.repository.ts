import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { TextoUtil } from '../../common/utils/texto.util.js';
import { Arquivo } from './entities/arquivo.entity.js';
import { DetalheArquivo } from './entities/detalhe-arquivo.entity.js';

@Injectable()
export class ArquivoRepository extends Repository<Arquivo> {
  constructor(dataSource: DataSource) {
    super(Arquivo, dataSource.createEntityManager());
  }

  listarPaginado(
    pagina: number,
    limite: number,
    extensao?: string,
    termo?: string,
  ): Promise<[Arquivo[], number]> {
    const consulta = this.createQueryBuilder('arquivo')
      .leftJoin('arquivo.fila', 'fila')
      .select([
        'arquivo.id',
        'arquivo.nome',
        'arquivo.extensao',
        'fila.id',
        'fila.status',
      ])
      .orderBy('arquivo.criadoEm', 'DESC')
      .addOrderBy('arquivo.id', 'DESC')
      .offset((pagina - 1) * limite)
      .limit(limite);

    if (extensao) {
      consulta.andWhere('arquivo.extensao = :extensao', { extensao });
    }

    if (termo) {
      const detalhesComTermo = consulta
        .subQuery()
        .select('1')
        .from(DetalheArquivo, 'detalhe')
        .where('detalhe.arquivo_id = arquivo.id')
        .andWhere("detalhe.texto_normalizado LIKE :termo ESCAPE '\\'")
        .getQuery();

      consulta
        .andWhere(`EXISTS ${detalhesComTermo}`)
        .setParameter('termo', `%${TextoUtil.escaparLike(termo)}%`);
    }

    return consulta.getManyAndCount();
  }

  buscarComDetalhes(id: number): Promise<Arquivo | null> {
    return this.findOne({
      where: { id },
      relations: { detalhes: true, fila: true },
      order: { detalhes: { pagina: 'ASC' } },
    });
  }

  buscarEstatisticas(arquivoId: number): Promise<DetalheArquivo[]> {
    return this.manager
      .createQueryBuilder(DetalheArquivo, 'detalhe')
      .select([
        'detalhe.id',
        'detalhe.pagina',
        'detalhe.totalPalavras',
        'detalhe.totalLinhas',
        'detalhe.palavrasFrequentes',
      ])
      .where('detalhe.arquivo_id = :arquivoId', { arquivoId })
      .orderBy('detalhe.pagina', 'ASC')
      .getMany();
  }

  buscarDetalhesParaTotal(arquivoId: number): Promise<DetalheArquivo[]> {
    return this.manager
      .createQueryBuilder(DetalheArquivo, 'detalhe')
      .select([
        'detalhe.id',
        'detalhe.totalPalavras',
        'detalhe.totalLinhas',
        'detalhe.textoNormalizado',
      ])
      .where('detalhe.arquivo_id = :arquivoId', { arquivoId })
      .getMany();
  }
}
