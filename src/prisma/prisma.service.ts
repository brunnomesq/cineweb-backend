import { Injectable } from '@nestjs/common';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import { PrismaClient } from '../generated/prisma/client';

const adapter = new PrismaLibSql({ url: 'file:./dev.db' });
const prismaInstance = new PrismaClient({ adapter } as any);

@Injectable()
export class PrismaService {
  readonly genero = prismaInstance.genero;
  readonly filme = prismaInstance.filme;
  readonly sala = prismaInstance.sala;
  readonly sessao = prismaInstance.sessao;
  readonly ingresso = prismaInstance.ingresso;
  readonly lancheCombo = prismaInstance.lancheCombo;
  readonly pedido = prismaInstance.pedido;
  readonly pedidoIngresso = prismaInstance.pedidoIngresso;
  readonly pedidoLanche = prismaInstance.pedidoLanche;
}
