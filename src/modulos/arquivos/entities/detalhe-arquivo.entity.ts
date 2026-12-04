import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { PalavraFrequente } from '../models/palavra-frequente.model.js';
import { Arquivo } from './arquivo.entity.js';

@Entity('detalhes_arquivo')
export class DetalheArquivo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'integer' })
  pagina: number;

  @Column({ type: 'text' })
  texto: string;

  @Column({ name: 'texto_normalizado', type: 'text' })
  textoNormalizado: string;

  @Column({ name: 'total_palavras', type: 'integer', default: 0 })
  totalPalavras: number;

  @Column({ name: 'total_linhas', type: 'integer', default: 0 })
  totalLinhas: number;

  @Column({ name: 'palavras_frequentes', type: 'simple-json', nullable: true })
  palavrasFrequentes: PalavraFrequente[] | null;

  @ManyToOne(() => Arquivo, (arquivo) => arquivo.detalhes, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'arquivo_id' })
  arquivo: Relation<Arquivo>;
}
