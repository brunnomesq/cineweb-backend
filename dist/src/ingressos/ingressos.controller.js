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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IngressosController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ingressos_service_1 = require("./ingressos.service");
const create_ingresso_dto_1 = require("./dto/create-ingresso.dto");
let IngressosController = class IngressosController {
    ingressosService;
    constructor(ingressosService) {
        this.ingressosService = ingressosService;
    }
    create(dto) {
        return this.ingressosService.create(dto);
    }
    findAll() {
        return this.ingressosService.findAll();
    }
    findOne(id) {
        return this.ingressosService.findOne(id);
    }
};
exports.IngressosController = IngressosController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Comprar ingresso (valida capacidade da sala)' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_ingresso_dto_1.CreateIngressoDto]),
    __metadata("design:returntype", void 0)
], IngressosController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todos os ingressos' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], IngressosController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar ingresso por ID' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], IngressosController.prototype, "findOne", null);
exports.IngressosController = IngressosController = __decorate([
    (0, swagger_1.ApiTags)('ingressos'),
    (0, common_1.Controller)('ingressos'),
    __metadata("design:paramtypes", [ingressos_service_1.IngressosService])
], IngressosController);
//# sourceMappingURL=ingressos.controller.js.map