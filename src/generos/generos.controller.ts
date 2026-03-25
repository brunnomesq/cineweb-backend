import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { GenerosService } from './generos.service';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { UpdateGeneroDto } from './dto/update-genero.dto';

@ApiTags('generos')
@Controller('generos')
export class GenerosController {
  constructor(private readonly generosService: GenerosService) {}

  @Post()
  @ApiOperation({ summary: 'Criar gênero' })
  @ApiResponse({ status: 201, description: 'Gênero criado com sucesso' })
  @ApiResponse({ status: 409, description: 'Nome já existe' })
  create(@Body() dto: CreateGeneroDto) {
    return this.generosService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os gêneros' })
  findAll() {
    return this.generosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar gênero por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.generosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar gênero' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateGeneroDto) {
    return this.generosService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover gênero' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.generosService.remove(id);
  }
}
