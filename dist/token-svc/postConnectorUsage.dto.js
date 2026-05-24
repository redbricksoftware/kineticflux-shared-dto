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
exports.PostConnectorUsageDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class PostConnectorUsageDto {
    orgId;
    connectorSlug;
    method;
    endpoint;
    statusCode;
    occurredAt;
    flowRunId;
    vertexId;
    idempotencyKey;
}
exports.PostConnectorUsageDto = PostConnectorUsageDto;
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "orgId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'slack', maxLength: 64 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "connectorSlug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'POST', maxLength: 10 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(10),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "method", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '/conversations.list', maxLength: 512 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(512),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "endpoint", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 200 }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], PostConnectorUsageDto.prototype, "statusCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-05-24T12:00:00.000Z' }),
    (0, class_validator_1.IsISO8601)(),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "occurredAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ format: 'uuid' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "flowRunId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "vertexId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ maxLength: 200 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "idempotencyKey", void 0);
