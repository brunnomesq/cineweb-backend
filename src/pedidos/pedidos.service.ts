import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePedidoDto } from './dto/create-pedido.dto';

@Injectable()
export class PedidosService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePedidoDto) {
    const ingressoIds = dto.ingressoIds ?? [];
    const lancheComboIds = dto.lancheComboIds ?? [];

    if (ingressoIds.length === 0 && lancheComboIds.length === 0) {
      throw new BadRequestException('O pedido deve ter pelo menos um ingresso ou lanche/combo');
    }

    // Buscar ingressos e calcular soma
    const ingressos = await Promise.all(
      ingressoIds.map((id) =>
        this.prisma.ingresso.findUnique({ where: { id } }).then((i) => {
          if (!i) throw new NotFoundException(`Ingresso ID ${id} não encontrado`);
          return i;
        }),
      ),
    );

    // Buscar lanches e calcular soma
    const lanches = await Promise.all(
      lancheComboIds.map((id) =>
        this.prisma.lancheCombo.findUnique({ where: { id } }).then((l) => {
          if (!l) throw new NotFoundException(`LancheCombo ID ${id} não encontrado`);
          return l;
        }),
      ),
    );

    // Regra de Negócio 3: calcular valorTotal automaticamente
    const totalIngressos = ingressos.reduce((sum, i) => sum + i.valorPago, 0);
    const totalLanches = lanches.reduce((sum, l) => sum + l.preco, 0);
    const valorTotal = totalIngressos + totalLanches;

    return this.prisma.pedido.create({
      data: {
        valorTotal,
        ingressos: {
          create: ingressoIds.map((id) => ({ ingressoId: id })),
        },
        lanches: {
          create: lancheComboIds.map((id) => ({ lancheComboId: id })),
        },
      },
      include: {
        ingressos: { include: { ingresso: { include: { sessao: { include: { filme: true } } } } } },
        lanches: { include: { lancheCombo: true } },
      },
    });
  }

  findAll() {
    return this.prisma.pedido.findMany({
      include: {
        ingressos: { include: { ingresso: { include: { sessao: { include: { filme: true } } } } } },
        lanches: { include: { lancheCombo: true } },
      },
    });
  }

  async findOne(id: number) {
    const pedido = await this.prisma.pedido.findUnique({
      where: { id },
      include: {
        ingressos: { include: { ingresso: { include: { sessao: { include: { filme: true } } } } } },
        lanches: { include: { lancheCombo: true } },
      },
    });
    if (!pedido) throw new NotFoundException('Pedido não encontrado');
    return pedido;
  }
}
