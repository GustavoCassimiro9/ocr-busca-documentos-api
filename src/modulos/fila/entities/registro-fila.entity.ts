import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Arquivo } from '../../arquivos/entities/arquivo.entity.js';
import { StatusFila } from '../enums/status-fila.enum.js';

@Entity('fila')
export class RegistroFila {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'arquivo_id', type: 'integer' })
  arquivoId: number;

  @OneToOne(() => Arquivo, (arquivo) => arquivo.fila, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'arquivo_id' })
  arquivo: Relation<Arquivo>;

  @Column({
    type: 'simple-enum',
    enum: StatusFila,
    default: StatusFila.PENDENTE,
  })
  status: StatusFila;

  @Column({ type: 'text', nullable: true })
  log: string | null;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;
}
