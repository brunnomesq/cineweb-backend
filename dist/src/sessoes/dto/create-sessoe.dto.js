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
exports.CreateSessoeDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateSessoeDto {
    filmeId;
    salaId;
    horarioInicio;
    valorIngresso;
}
exports.CreateSessoeDto = CreateSessoeDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ID do filme' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CreateSessoeDto.prototype, "filmeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ID da sala' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CreateSessoeDto.prototype, "salaId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-04-01T20:00:00.000Z', description: 'Horário de início da sessão' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateSessoeDto.prototype, "horarioInicio", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 30.0, description: 'Valor do ingresso inteiro' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateSessoeDto.prototype, "valorIngresso", void 0);
//# sourceMappingURL=create-sessoe.dto.js.map