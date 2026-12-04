import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FilaModule } from '../fila/fila.module.js';
import { OcrModule } from '../ocr/ocr.module.js';
import { ArquivoRepository } from './arquivo.repository.js';
import { ArquivosController } from './arquivos.controller.js';
import { ArquivosService } from './arquivos.service.js';
import { Arquivo } from './entities/arquivo.entity.js';
import { DetalheArquivo } from './entities/detalhe-arquivo.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Arquivo, DetalheArquivo]),
    OcrModule,
    FilaModule,
  ],
  controllers: [ArquivosController],
  providers: [ArquivosService, ArquivoRepository],
  exports: [ArquivosService],
})
export class ArquivosModule {}
