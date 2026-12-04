import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { RegistroFila } from './entities/registro-fila.entity.js';
import { StatusFila } from './enums/status-fila.enum.js';

@Injectable()
export class FilaRepository extends Repository<RegistroFila> {
  constructor(dataSource: DataSource) {
    super(RegistroFila, dataSource.createEntityManager());
  }

  existeEmProcessamento(): Promise<boolean> {
    return this.existsBy({ status: StatusFila.PROCESSANDO });
  }

  buscarPendentes(): Promise<RegistroFila[]> {
    return this.find({
      where: { status: StatusFila.PENDENTE },
      order: { criadoEm: 'ASC', id: 'ASC' },
    });
  }

  async marcarComoProcessando(id: number): Promise<boolean> {
    const resultado = await this.update(
      { id, status: StatusFila.PENDENTE },
      { status: StatusFila.PROCESSANDO },
    );

    return resultado.affected === 1;
  }

  async atualizarStatus(id: number, status: StatusFila): Promise<void> {
    await this.update({ id }, { status });
  }

  async marcarComoErro(id: number, log: string): Promise<void> {
    await this.update({ id }, { status: StatusFila.ERRO, log });
  }
}
