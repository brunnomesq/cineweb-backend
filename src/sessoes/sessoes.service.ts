import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSessoeDto } from './dto/create-sessoe.dto';
import { UpdateSessoeDto } from './dto/update-sessoe.dto';

@Injectable()
export class SessoesService {
  constructor(private prisma: PrismaService) {}

  private async verificarConflito(
    salaId: number,
    filmeId: number,
    horarioInicio: Date,
    excludeId?: number,
  ) {
    const filme = await this.prisma.filme.findUnique({ where: { id: filmeId } });
    if (!filme) throw new NotFoundException('Filme não encontrado');

    const horarioFim = new Date(horarioInicio.getTime() + filme.duracao * 60 * 1000);

    const sessoes = await this.prisma.sessao.findMany({
      where: {
        salaId,
        id: excludeId ? { not: excludeId } : undefined,
      },
      include: { filme: true },
    });

    for (const sessao of sessoes) {
      const inicio = new Date(sessao.horarioInicio);
      const fim = new Date(inicio.getTime() + sessao.filme.duracao * 60 * 1000);

      // Checa sobreposição: novoInicio < fimExistente E novoFim > inicioExistente
      if (horarioInicio < fim && horarioFim > inicio) {
        throw new BadRequestException(
          `Conflito de horário com a sessão ID ${sessao.id} na sala`,
        );
      }
    }
  }

  async create(dto: CreateSessoeDto) {
    const sala = await this.prisma.sala.findUnique({ where: { id: dto.salaId } });
    if (!sala) throw new NotFoundException('Sala não encontrada');

    const horario = new Date(dto.horarioInicio);
    await this.verificarConflito(dto.salaId, dto.filmeId, horario);

    return this.prisma.sessao.create({
      data: {
        filmeId: dto.filmeId,
        salaId: dto.salaId,
        horarioInicio: horario,
        valorIngresso: dto.valorIngresso,
      },
      include: { filme: { include: { genero: true } }, sala: true },
    });
  }

  findAll() {
    return this.prisma.sessao.findMany({
      include: { filme: { include: { genero: true } }, sala: true },
    });
  }

  async findOne(id: number) {
    const sessao = await this.prisma.sessao.findUnique({
      where: { id },
      include: { filme: { include: { genero: true } }, sala: true, ingressos: true },
    });
    if (!sessao) throw new NotFoundException('Sessão não encontrada');
    return sessao;
  }

  async update(id: number, dto: UpdateSessoeDto) {
    const sessaoAtual = await this.findOne(id);

    const salaId = dto.salaId ?? sessaoAtual.salaId;
    const filmeId = dto.filmeId ?? sessaoAtual.filmeId;
    const horarioInicio = dto.horarioInicio
      ? new Date(dto.horarioInicio)
      : new Date(sessaoAtual.horarioInicio);

    await this.verificarConflito(salaId, filmeId, horarioInicio, id);

    return this.prisma.sessao.update({
      where: { id },
      data: {
        filmeId,
        salaId,
        horarioInicio,
        valorIngresso: dto.valorIngresso,
      },
      include: { filme: { include: { genero: true } }, sala: true },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.sessao.delete({ where: { id } });
  }
}
