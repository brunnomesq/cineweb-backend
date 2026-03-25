import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { IngressosService } from './ingressos.service';
import { CreateIngressoDto } from './dto/create-ingresso.dto';

@ApiTags('ingressos')
@Controller('ingressos')
export class IngressosController {
  constructor(private readonly ingressosService: IngressosService) {}

  @Post()
  @ApiOperation({ summary: 'Comprar ingresso (valida capacidade da sala)' })
  create(@Body() dto: CreateIngressoDto) {
    return this.ingressosService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os ingressos' })
  findAll() {
    return this.ingressosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar ingresso por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ingressosService.findOne(id);
  }
}
