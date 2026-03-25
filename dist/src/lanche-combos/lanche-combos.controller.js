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
exports.LancheCombosController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const lanche_combos_service_1 = require("./lanche-combos.service");
const create_lanche_combo_dto_1 = require("./dto/create-lanche-combo.dto");
const update_lanche_combo_dto_1 = require("./dto/update-lanche-combo.dto");
let LancheCombosController = class LancheCombosController {
    lancheCombosService;
    constructor(lancheCombosService) {
        this.lancheCombosService = lancheCombosService;
    }
    create(dto) {
        return this.lancheCombosService.create(dto);
    }
    findAll() {
        return this.lancheCombosService.findAll();
    }
    findOne(id) {
        return this.lancheCombosService.findOne(id);
    }
    update(id, dto) {
        return this.lancheCombosService.update(id, dto);
    }
    remove(id) {
        return this.lancheCombosService.remove(id);
    }
};
exports.LancheCombosController = LancheCombosController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Criar lanche/combo' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_lanche_combo_dto_1.CreateLancheComboDto]),
    __metadata("design:returntype", void 0)
], LancheCombosController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todos os lanches/combos' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LancheCombosController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar lanche/combo por ID' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], LancheCombosController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar lanche/combo' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_lanche_combo_dto_1.UpdateLancheComboDto]),
    __metadata("design:returntype", void 0)
], LancheCombosController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Remover lanche/combo' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], LancheCombosController.prototype, "remove", null);
exports.LancheCombosController = LancheCombosController = __decorate([
    (0, swagger_1.ApiTags)('lanche-combos'),
    (0, common_1.Controller)('lanche-combos'),
    __metadata("design:paramtypes", [lanche_combos_service_1.LancheCombosService])
], LancheCombosController);
//# sourceMappingURL=lanche-combos.controller.js.map