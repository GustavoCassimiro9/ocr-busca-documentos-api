export class TextoUtil {
  static normalizar(texto: string): string {
    return texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  }

  static escaparLike(texto: string): string {
    return texto.replace(/[\\%_]/g, (caractere) => `\\${caractere}`);
  }
}
