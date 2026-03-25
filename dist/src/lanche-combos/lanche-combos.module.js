"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LancheCombosModule = void 0;
const common_1 = require("@nestjs/common");
const lanche_combos_service_1 = require("./lanche-combos.service");
const lanche_combos_controller_1 = require("./lanche-combos.controller");
const prisma_module_1 = require("../prisma/prisma.module");
let LancheCombosModule = class LancheCombosModule {
};
exports.LancheCombosModule = LancheCombosModule;
exports.LancheCombosModule = LancheCombosModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        controllers: [lanche_combos_controller_1.LancheCombosController],
        providers: [lanche_combos_service_1.LancheCombosService],
    })
], LancheCombosModule);
//# sourceMappingURL=lanche-combos.module.js.map