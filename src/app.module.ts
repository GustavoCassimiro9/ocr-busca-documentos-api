import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseConfig } from './config/database.config.js';
import { ArquivosModule } from './modulos/arquivos/arquivos.module.js';
import { FilaModule } from './modulos/fila/fila.module.js';
import { OcrModule } from './modulos/ocr/ocr.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => DatabaseConfig.criar(config),
    }),
    ArquivosModule,
    OcrModule,
    FilaModule,
  ],
})
export class AppModule {}
