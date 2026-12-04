import { Injectable, Logger } from '@nestjs/common';
import { RegistroFila } from './entities/registro-fila.entity.js';
import { StatusFila } from './enums/status-fila.enum.js';
import { FilaRepository } from './fila.repository.js';
import { ProcessadorFila } from './models/processador-fila.model.js';

@Injectable()
export class FilaService {
  private readonly logger = new Logger(FilaService.name);
  private processador: ProcessadorFila | null = null;

  constructor(private readonly filaRepository: FilaRepository) {}

  definirProcessador(processador: ProcessadorFila): void {
    this.processador = processador;
  }

  adicionar(arquivoId: number): Promise<RegistroFila> {
    const registro = this.filaRepository.create({ arquivoId });
    return this.filaRepository.save(registro);
  }

  async consumirPendentes(): Promise<void> {
    if (!this.processador) {
      return;
    }

    const existeEmProcessamento =
      await this.filaRepository.existeEmProcessamento();

    if (existeEmProcessamento) {
      return;
    }

    const pendentes = await this.filaRepository.buscarPendentes();
    await pendentes.reduce(async (anterior, registro) => {
      await anterior;

      await this.processarRegistro(registro);
    }, Promise.resolve());
  }

  private async processarRegistro(registro: RegistroFila): Promise<void> {
    const marcado = await this.filaRepository.marcarComoProcessando(
      registro.id,
    );

    if (!marcado || !this.processador) {
      return;
    }

    try {
      await this.processador(registro.arquivoId);

      await this.filaRepository.atualizarStatus(
        registro.id,
        StatusFila.CONCLUIDO,
      );
    } catch (erro) {
      this.logger.error(`Erro no registro ${registro.id} da fila`, erro);
      await this.filaRepository.marcarComoErro(
        registro.id,
        this.montarLog(erro),
      );
    }
  }

  private montarLog(erro: unknown): string {
    if (!(erro instanceof Error)) {
      return String(erro);
    }

    if (erro.cause instanceof Error) {
      return `${erro.message}: ${erro.cause.message}`;
    }

    return erro.message;
  }
}
