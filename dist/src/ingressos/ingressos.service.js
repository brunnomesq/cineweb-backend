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
exports.IngressosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let IngressosService = class IngressosService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const sessao = await this.prisma.sessao.findUnique({
            where: { id: dto.sessaoId },
            include: { sala: true, ingressos: true },
        });
        if (!sessao)
            throw new common_1.NotFoundException('Sessão não encontrada');
        if (sessao.ingressos.length >= sessao.sala.capacidade) {
            throw new common_1.BadRequestException(`Sessão lotada. Capacidade máxima da sala: ${sessao.sala.capacidade}`);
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
    async findOne(id) {
        const ingresso = await this.prisma.ingresso.findUnique({
            where: { id },
            include: { sessao: { include: { filme: true, sala: true } } },
        });
        if (!ingresso)
            throw new common_1.NotFoundException('Ingresso não encontrado');
        return ingresso;
    }
};
exports.IngressosService = IngressosService;
exports.IngressosService = IngressosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], IngressosService);
//# sourceMappingURL=ingressos.service.js.map