var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsUUID, IsString, MaxLength, IsInt, IsISO8601, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
export class PostConnectorUsageDto {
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
__decorate([
    ApiProperty({ format: 'uuid' }),
    IsUUID(),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "orgId", void 0);
__decorate([
    ApiProperty({ example: 'slack', maxLength: 64 }),
    IsString(),
    MaxLength(64),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "connectorSlug", void 0);
__decorate([
    ApiProperty({ example: 'POST', maxLength: 10 }),
    IsString(),
    MaxLength(10),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "method", void 0);
__decorate([
    ApiProperty({ example: '/conversations.list', maxLength: 512 }),
    IsString(),
    MaxLength(512),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "endpoint", void 0);
__decorate([
    ApiProperty({ example: 200 }),
    IsInt(),
    __metadata("design:type", Number)
], PostConnectorUsageDto.prototype, "statusCode", void 0);
__decorate([
    ApiProperty({ example: '2026-05-24T12:00:00.000Z' }),
    IsISO8601(),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "occurredAt", void 0);
__decorate([
    ApiPropertyOptional({ format: 'uuid' }),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "flowRunId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "vertexId", void 0);
__decorate([
    ApiPropertyOptional({ maxLength: 200 }),
    IsOptional(),
    IsString(),
    MaxLength(200),
    __metadata("design:type", String)
], PostConnectorUsageDto.prototype, "idempotencyKey", void 0);
