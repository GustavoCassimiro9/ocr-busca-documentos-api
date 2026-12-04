import { StatusFila } from '../../fila/enums/status-fila.enum.js';

export class ArquivoListagem {
  id: number;
  nome: string;
  tipo: string;
  status: StatusFila | null;
}
