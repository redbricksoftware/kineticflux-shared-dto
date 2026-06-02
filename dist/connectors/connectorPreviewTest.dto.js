var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsObject, IsOptional, IsUUID } from 'class-validator';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum.js';
export class PreviewConnectorTestDTO {
    connectorId;
    credsJson;
    metadata;
    authType;
}
__decorate([
    ApiProperty({
        description: 'Catalog connector to materialize a transient client for.',
        example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
        type: String,
        format: 'uuid',
    }),
    IsUUID(),
    __metadata("design:type", String)
], PreviewConnectorTestDTO.prototype, "connectorId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Connector credentials JSON, same shape as CreateConnectorInstanceDTO.credsJson. Validated per connector.authType.',
        type: 'object',
        additionalProperties: true,
        example: { accessKeyId: 'AKIAIOSFODNN7EXAMPLE', secretAccessKey: 'secret' },
    }),
    IsObject(),
    IsOptional(),
    __metadata("design:type", Object)
], PreviewConnectorTestDTO.prototype, "credsJson", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Non-sensitive per-vendor metadata used by the probe (e.g. region, bucket, host).',
        type: 'object',
        additionalProperties: true,
        example: { region: 'us-east-1', bucket: 'my-data' },
    }),
    IsObject(),
    IsOptional(),
    __metadata("design:type", Object)
], PreviewConnectorTestDTO.prototype, "metadata", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Auth scheme to test against. Required for multi-auth connectors (e.g. generic_http) where the credential shape varies per scheme. When omitted the svc falls back to the catalog connector\'s default auth type.',
        enum: ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        example: ConnectorAuthTypeENUM.BEARER,
    }),
    IsOptional(),
    IsEnum(ConnectorAuthTypeENUM),
    __metadata("design:type", String)
], PreviewConnectorTestDTO.prototype, "authType", void 0);
export class PreviewConnectorTestResultDTO {
    ok;
    message;
}
__decorate([
    ApiProperty({
        description: 'True when the probe succeeded. False when the credentials are unusable.',
        type: Boolean,
        example: true,
    }),
    __metadata("design:type", Boolean)
], PreviewConnectorTestResultDTO.prototype, "ok", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Vendor-specific failure detail when ok=false. Omitted on success.',
        type: String,
        example: 'HeadBucket failed: AccessDenied',
    }),
    __metadata("design:type", String)
], PreviewConnectorTestResultDTO.prototype, "message", void 0);
