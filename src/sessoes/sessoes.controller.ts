import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { SessoesService } from './sessoes.service';
import { CreateSessoeDto } from './dto/create-sessoe.dto';
import { UpdateSessoeDto } from './dto/update-sessoe.dto';

@ApiTags('sessoes')
@Controller('sessoes')
export class SessoesController {
  constructor(private readonly sessoesService: SessoesService) {}

  @Post()
  @ApiOperation({ summary: 'Criar sessão (valida conflito de horário na sala)' })
  create(@Body() dto: CreateSessoeDto) {
    return this.sessoesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as sessões' })
  findAll() {
    return this.sessoesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar sessão por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.sessoesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar sessão (revalida conflito de horário)' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSessoeDto) {
    return this.sessoesService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover sessão' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.sessoesService.remove(id);
  }
}
