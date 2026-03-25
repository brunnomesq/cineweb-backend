"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaService = void 0;
const common_1 = require("@nestjs/common");
const adapter_libsql_1 = require("@prisma/adapter-libsql");
const client_1 = require("../generated/prisma/client");
const adapter = new adapter_libsql_1.PrismaLibSql({ url: 'file:./dev.db' });
const prismaInstance = new client_1.PrismaClient({ adapter });
let PrismaService = class PrismaService {
    genero = prismaInstance.genero;
    filme = prismaInstance.filme;
    sala = prismaInstance.sala;
    sessao = prismaInstance.sessao;
    ingresso = prismaInstance.ingresso;
    lancheCombo = prismaInstance.lancheCombo;
    pedido = prismaInstance.pedido;
    pedidoIngresso = prismaInstance.pedidoIngresso;
    pedidoLanche = prismaInstance.pedidoLanche;
};
exports.PrismaService = PrismaService;
exports.PrismaService = PrismaService = __decorate([
    (0, common_1.Injectable)()
], PrismaService);
//# sourceMappingURL=prisma.service.js.map