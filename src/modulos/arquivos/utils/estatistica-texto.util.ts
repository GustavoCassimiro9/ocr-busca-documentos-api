import { PalavraFrequente } from '../models/palavra-frequente.model.js';

export class EstatisticaTextoUtil {
  private static readonly TAMANHO_MINIMO_PALAVRA = 3;

  private static readonly STOPWORDS = new Set([
    'ante',
    'antes',
    'apos',
    'aquela',
    'aquelas',
    'aquele',
    'aqueles',
    'aquilo',
    'aos',
    'assim',
    'ate',
    'cada',
    'com',
    'como',
    'contra',
    'das',
    'del',
    'depois',
    'desde',
    'dos',
    'ela',
    'elas',
    'ele',
    'eles',
    'entao',
    'entre',
    'era',
    'eram',
    'essa',
    'essas',
    'esse',
    'esses',
    'esta',
    'estao',
    'estas',
    'este',
    'estes',
    'foi',
    'foram',
    'isso',
    'isto',
    'lhe',
    'lhes',
    'mais',
    'mas',
    'mesma',
    'mesmo',
    'muito',
    'nao',
    'nas',
    'nem',
    'nos',
    'num',
    'numa',
    'onde',
    'para',
    'pela',
    'pelas',
    'pelo',
    'pelos',
    'pode',
    'porque',
    'qual',
    'quais',
    'quando',
    'que',
    'quem',
    'sao',
    'seja',
    'sem',
    'ser',
    'seu',
    'seus',
    'sob',
    'sobre',
    'sua',
    'suas',
    'tambem',
    'tem',
    'ter',
    'toda',
    'todas',
    'todo',
    'todos',
    'uma',
    'umas',
    'uns',
    'voce',
    'voces',
  ]);

  static contarPalavras(texto: string): number {
    return texto.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  }

  static contarLinhas(texto: string): number {
    return texto.split(/\r?\n/).filter((linha) => linha.trim() !== '').length;
  }

  static palavrasMaisFrequentes(
    textoNormalizado: string,
    limite = 10,
  ): PalavraFrequente[] {
    const palavras = (textoNormalizado.match(/\p{L}+/gu) ?? []).filter(
      (palavra) =>
        palavra.length >= EstatisticaTextoUtil.TAMANHO_MINIMO_PALAVRA &&
        !EstatisticaTextoUtil.STOPWORDS.has(palavra),
    );

    const contagem = palavras.reduce((mapa, palavra) => {
      mapa.set(palavra, (mapa.get(palavra) ?? 0) + 1);
      return mapa;
    }, new Map<string, number>());

    return [...contagem.entries()]
      .map(([palavra, quantidade]) => ({ palavra, quantidade }))
      .sort(
        (a, b) =>
          b.quantidade - a.quantidade || a.palavra.localeCompare(b.palavra),
      )
      .slice(0, limite);
  }
}
