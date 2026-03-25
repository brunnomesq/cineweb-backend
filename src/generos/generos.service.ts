import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { UpdateGeneroDto } from './dto/update-genero.dto';

@Injectable()
export class GenerosService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateGeneroDto) {
    const exists = await this.prisma.genero.findUnique({ where: { nome: dto.nome } });
    if (exists) throw new ConflictException('Já existe um gênero com esse nome');
    return this.prisma.genero.create({ data: dto });
  }

  findAll() {
    return this.prisma.genero.findMany({ include: { filmes: true } });
  }

  async findOne(id: number) {
    const genero = await this.prisma.genero.findUnique({ where: { id }, include: { filmes: true } });
    if (!genero) throw new NotFoundException('Gênero não encontrado');
    return genero;
  }

  async update(id: number, dto: UpdateGeneroDto) {
    await this.findOne(id);
    return this.prisma.genero.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.genero.delete({ where: { id } });
  }
}
