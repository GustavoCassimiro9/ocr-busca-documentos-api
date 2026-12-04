import { createHash, randomUUID } from 'node:crypto';
import { extname, join } from 'node:path';

export class ArquivoStorageUtil {
  static extrairExtensao(nomeArquivo: string): string {
    return (
      extname(nomeArquivo).replace('.', '').toLowerCase() || 'sem-extensao'
    );
  }

  static gerarHash(): string {
    return createHash('sha256').update(randomUUID()).digest('hex');
  }

  static montarCaminho(
    pastaUploads: string,
    extensao: string,
    hash: string,
  ): string {
    return join(pastaUploads, extensao, `${hash}.${extensao}`);
  }
}
