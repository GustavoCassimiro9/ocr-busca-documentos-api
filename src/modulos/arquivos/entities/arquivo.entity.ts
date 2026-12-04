import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  type Relation,
  UpdateDateColumn,
} from 'typeorm';
import { RegistroFila } from '../../fila/entities/registro-fila.entity.js';
import { DetalheArquivo } from './detalhe-arquivo.entity.js';

@Entity('arquivos')
export class Arquivo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  nome: string;

  @Column({ name: 'mime_type', type: 'varchar', length: 100 })
  mimeType: string;

  @Column({ type: 'varchar', length: 20 })
  extensao: string;

  @Column({ type: 'varchar', length: 64, unique: true })
  hash: string;

  @Column({ type: 'varchar', length: 500 })
  caminho: string;

  @OneToMany(() => DetalheArquivo, (detalhe) => detalhe.arquivo, {
    cascade: true,
  })
  detalhes: Relation<DetalheArquivo[]>;

  @OneToOne(() => RegistroFila, (registro) => registro.arquivo)
  fila: Relation<RegistroFila> | null;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;
}
