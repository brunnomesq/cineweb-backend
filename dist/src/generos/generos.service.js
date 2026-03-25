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
exports.GenerosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let GenerosService = class GenerosService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const exists = await this.prisma.genero.findUnique({ where: { nome: dto.nome } });
        if (exists)
            throw new common_1.ConflictException('Já existe um gênero com esse nome');
        return this.prisma.genero.create({ data: dto });
    }
    findAll() {
        return this.prisma.genero.findMany({ include: { filmes: true } });
    }
    async findOne(id) {
        const genero = await this.prisma.genero.findUnique({ where: { id }, include: { filmes: true } });
        if (!genero)
            throw new common_1.NotFoundException('Gênero não encontrado');
        return genero;
    }
    async update(id, dto) {
        await this.findOne(id);
        return this.prisma.genero.update({ where: { id }, data: dto });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.genero.delete({ where: { id } });
    }
};
exports.GenerosService = GenerosService;
exports.GenerosService = GenerosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GenerosService);
//# sourceMappingURL=generos.service.js.map