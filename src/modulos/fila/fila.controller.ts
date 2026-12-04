import { Controller } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { FilaService } from './fila.service.js';

@Controller()
export class FilaController {
  constructor(private readonly filaService: FilaService) {}

  @Cron('*/5 * * * * *')
  consumirPendentes(): Promise<void> {
    return this.filaService.consumirPendentes();
  }
}
