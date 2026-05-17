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
exports.PreviewConnectorTestResultDTO = exports.PreviewConnectorTestDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class PreviewConnectorTestDTO {
    connectorId;
    credsJson;
    metadata;
}
exports.PreviewConnectorTestDTO = PreviewConnectorTestDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Catalog connector to materialize a transient client for.',
        example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
        type: String,
        format: 'uuid',
    }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], PreviewConnectorTestDTO.prototype, "connectorId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Connector credentials JSON, same shape as CreateConnectorInstanceDTO.credsJson. Validated per connector.authType.',
        type: 'object',
        additionalProperties: true,
        example: { accessKeyId: 'AKIAIOSFODNN7EXAMPLE', secretAccessKey: 'secret' },
    }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], PreviewConnectorTestDTO.prototype, "credsJson", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Non-sensitive per-vendor metadata used by the probe (e.g. region, bucket, host).',
        type: 'object',
        additionalProperties: true,
        example: { region: 'us-east-1', bucket: 'my-data' },
    }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], PreviewConnectorTestDTO.prototype, "metadata", void 0);
class PreviewConnectorTestResultDTO {
    ok;
    message;
}
exports.PreviewConnectorTestResultDTO = PreviewConnectorTestResultDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'True when the probe succeeded. False when the credentials are unusable.',
        type: Boolean,
        example: true,
    }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], PreviewConnectorTestResultDTO.prototype, "ok", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Vendor-specific failure detail when ok=false. Omitted on success.',
        type: String,
        example: 'HeadBucket failed: AccessDenied',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PreviewConnectorTestResultDTO.prototype, "message", void 0);
