import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIngressoDto } from './dto/create-ingresso.dto';

@Injectable()
export class IngressosService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateIngressoDto) {
    // Buscar sessão com sala para verificar capacidade
    const sessao = await this.prisma.sessao.findUnique({
      where: { id: dto.sessaoId },
      include: { sala: true, ingressos: true },
    });
    if (!sessao) throw new NotFoundException('Sessão não encontrada');

    // Regra de Negócio 2: capacidade da sala
    if (sessao.ingressos.length >= sessao.sala.capacidade) {
      throw new BadRequestException(
        `Sessão lotada. Capacidade máxima da sala: ${sessao.sala.capacidade}`,
      );
    }

    return this.prisma.ingresso.create({
      data: dto,
      include: { sessao: { include: { filme: true, sala: true } } },
    });
  }

  findAll() {
    return this.prisma.ingresso.findMany({
      include: { sessao: { include: { filme: true, sala: true } } },
    });
  }

  async findOne(id: number) {
    const ingresso = await this.prisma.ingresso.findUnique({
      where: { id },
      include: { sessao: { include: { filme: true, sala: true } } },
    });
    if (!ingresso) throw new NotFoundException('Ingresso não encontrado');
    return ingresso;
  }
}
