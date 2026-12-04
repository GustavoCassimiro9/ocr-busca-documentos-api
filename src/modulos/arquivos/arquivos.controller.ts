import {
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
  StreamableFile,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Pagina } from '../../common/models/pagina.model.js';
import { ArquivosService } from './arquivos.service.js';
import { ListarArquivosDto } from './dto/listar-arquivos.dto.js';
import { Arquivo } from './entities/arquivo.entity.js';
import { ArquivoListagem } from './models/arquivo-listagem.model.js';
import { EstatisticaPagina } from './models/estatistica-pagina.model.js';
import { EstatisticaTotal } from './models/estatistica-total.model.js';

@Controller('arquivos')
export class ArquivosController {
  constructor(private readonly arquivosService: ArquivosService) {}

  @Get()
  listar(@Query() filtro: ListarArquivosDto): Promise<Pagina<ArquivoListagem>> {
    return this.arquivosService.listar(filtro);
  }

  @Get(':id/arquivo')
  buscarArquivoOriginal(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<StreamableFile> {
    return this.arquivosService.buscarArquivoOriginal(id);
  }

  @Get(':id/estatisticas/total')
  buscarEstatisticaTotal(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<EstatisticaTotal> {
    return this.arquivosService.buscarEstatisticaTotal(id);
  }

  @Get(':id/estatisticas')
  buscarEstatisticas(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<EstatisticaPagina[]> {
    return this.arquivosService.buscarEstatisticas(id);
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number): Promise<Arquivo> {
    return this.arquivosService.buscarPorId(id);
  }

  @Post()
  @UseInterceptors(FileInterceptor('arquivo'))
  criar(@UploadedFile() arquivo: Express.Multer.File): Promise<Arquivo> {
    return this.arquivosService.criar(arquivo);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deletar(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.arquivosService.deletar(id);
  }
}
