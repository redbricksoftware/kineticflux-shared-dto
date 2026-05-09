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
exports.ConnectorInstanceRowDTO = exports.UpdateConnectorInstanceDTO = exports.CreateConnectorInstanceDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const connectorStatus_enum_1 = require("../shared/enums/connectorStatus.enum");
class CreateConnectorInstanceDTO {
    connectorId;
    name;
    secretRefId;
    metadata;
}
exports.CreateConnectorInstanceDTO = CreateConnectorInstanceDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "connectorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ minLength: 1, maxLength: 100 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ format: 'uuid', description: 'Required when connector authType !== NONE' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "secretRefId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Free-form per-vendor metadata' }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateConnectorInstanceDTO.prototype, "metadata", void 0);
class UpdateConnectorInstanceDTO {
    name;
    secretRefId;
    enabled;
    metadata;
}
exports.UpdateConnectorInstanceDTO = UpdateConnectorInstanceDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ minLength: 1, maxLength: 100 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], UpdateConnectorInstanceDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateConnectorInstanceDTO.prototype, "secretRefId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateConnectorInstanceDTO.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], UpdateConnectorInstanceDTO.prototype, "metadata", void 0);
class ConnectorInstanceRowDTO {
    connectorInstanceId;
    organizationId;
    connectorId;
    connectorVendor;
    connectorDisplayName;
    connectorIcon;
    connectorStatus;
    name;
    secretRefId;
    enabled;
    lastUsedAt;
    createdAt;
    updatedAt;
    createdBy;
}
exports.ConnectorInstanceRowDTO = ConnectorInstanceRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorInstanceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorVendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorDisplayName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "connectorIcon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: connectorStatus_enum_1.ConnectorStatusENUM }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ format: 'uuid' }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "secretRefId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], ConnectorInstanceRowDTO.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ISO datetime' }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "lastUsedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO datetime' }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO datetime' }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ format: 'uuid' }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "createdBy", void 0);
