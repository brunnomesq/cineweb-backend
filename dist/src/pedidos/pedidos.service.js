"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PedidosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let PedidosService = class PedidosService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const ingressoIds = dto.ingressoIds ?? [];
        const lancheComboIds = dto.lancheComboIds ?? [];
        if (ingressoIds.length === 0 && lancheComboIds.length === 0) {
            throw new common_1.BadRequestException('O pedido deve ter pelo menos um ingresso ou lanche/combo');
        }
        const ingressos = await Promise.all(ingressoIds.map((id) => this.prisma.ingresso.findUnique({ where: { id } }).then((i) => {
            if (!i)
                throw new common_1.NotFoundException(`Ingresso ID ${id} não encontrado`);
            return i;
        })));
        const lanches = await Promise.all(lancheComboIds.map((id) => this.prisma.lancheCombo.findUnique({ where: { id } }).then((l) => {
            if (!l)
                throw new common_1.NotFoundException(`LancheCombo ID ${id} não encontrado`);
            return l;
        })));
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
    async findOne(id) {
        const pedido = await this.prisma.pedido.findUnique({
            where: { id },
            include: {
                ingressos: { include: { ingresso: { include: { sessao: { include: { filme: true } } } } } },
                lanches: { include: { lancheCombo: true } },
            },
        });
        if (!pedido)
            throw new common_1.NotFoundException('Pedido não encontrado');
        return pedido;
    }
};
exports.PedidosService = PedidosService;
exports.PedidosService = PedidosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PedidosService);
//# sourceMappingURL=pedidos.service.js.map