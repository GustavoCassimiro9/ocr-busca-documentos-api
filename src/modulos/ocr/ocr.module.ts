import { Module } from '@nestjs/common';
import { FilaModule } from '../fila/fila.module.js';
import { OcrController } from './ocr.controller.js';
import { OcrService } from './ocr.service.js';

@Module({
  imports: [FilaModule],
  controllers: [OcrController],
  providers: [OcrService],
  exports: [OcrService],
})
export class OcrModule {}
