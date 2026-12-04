import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FilaController } from './fila.controller.js';
import { RegistroFila } from './entities/registro-fila.entity.js';
import { FilaRepository } from './fila.repository.js';
import { FilaService } from './fila.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([RegistroFila])],
  controllers: [FilaController],
  providers: [FilaService, FilaRepository],
  exports: [FilaService],
})
export class FilaModule {}
