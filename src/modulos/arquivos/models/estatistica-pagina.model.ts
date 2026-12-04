import { PalavraFrequente } from './palavra-frequente.model.js';

export class EstatisticaPagina {
  pagina: number;
  totalPalavras: number;
  totalLinhas: number;
  palavrasFrequentes: PalavraFrequente[];
}
