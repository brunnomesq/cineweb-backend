import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { LancheCombosService } from './lanche-combos.service';
import { CreateLancheComboDto } from './dto/create-lanche-combo.dto';
import { UpdateLancheComboDto } from './dto/update-lanche-combo.dto';

@ApiTags('lanche-combos')
@Controller('lanche-combos')
export class LancheCombosController {
  constructor(private readonly lancheCombosService: LancheCombosService) {}

  @Post()
  @ApiOperation({ summary: 'Criar lanche/combo' })
  create(@Body() dto: CreateLancheComboDto) {
    return this.lancheCombosService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os lanches/combos' })
  findAll() {
    return this.lancheCombosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar lanche/combo por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.lancheCombosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar lanche/combo' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLancheComboDto) {
    return this.lancheCombosService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover lanche/combo' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.lancheCombosService.remove(id);
  }
}
