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
exports.SessoesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SessoesService = class SessoesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async verificarConflito(salaId, filmeId, horarioInicio, excludeId) {
        const filme = await this.prisma.filme.findUnique({ where: { id: filmeId } });
        if (!filme)
            throw new common_1.NotFoundException('Filme não encontrado');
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
            if (horarioInicio < fim && horarioFim > inicio) {
                throw new common_1.BadRequestException(`Conflito de horário com a sessão ID ${sessao.id} na sala`);
            }
        }
    }
    async create(dto) {
        const sala = await this.prisma.sala.findUnique({ where: { id: dto.salaId } });
        if (!sala)
            throw new common_1.NotFoundException('Sala não encontrada');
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
    async findOne(id) {
        const sessao = await this.prisma.sessao.findUnique({
            where: { id },
            include: { filme: { include: { genero: true } }, sala: true, ingressos: true },
        });
        if (!sessao)
            throw new common_1.NotFoundException('Sessão não encontrada');
        return sessao;
    }
    async update(id, dto) {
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
    async remove(id) {
        await this.findOne(id);
        return this.prisma.sessao.delete({ where: { id } });
    }
};
exports.SessoesService = SessoesService;
exports.SessoesService = SessoesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SessoesService);
//# sourceMappingURL=sessoes.service.js.map