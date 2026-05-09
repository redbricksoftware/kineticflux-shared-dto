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
exports.UpdateCatalogConnectorDTO = exports.CreateCatalogConnectorDTO = exports.CatalogConnectorDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const connectorAuthType_enum_1 = require("../shared/enums/connectorAuthType.enum");
const connectorCategory_enum_1 = require("../shared/enums/connectorCategory.enum");
const connectorStatus_enum_1 = require("../shared/enums/connectorStatus.enum");
class CatalogConnectorDTO {
    connectorId;
    vendor;
    displayName;
    category;
    icon;
    authType;
    status;
    docsUrl;
    deprecationNote;
}
exports.CatalogConnectorDTO = CatalogConnectorDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "connectorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: connectorCategory_enum_1.ConnectorCategoryENUM }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], CatalogConnectorDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: connectorAuthType_enum_1.ConnectorAuthTypeENUM }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "authType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: connectorStatus_enum_1.ConnectorStatusENUM }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], CatalogConnectorDTO.prototype, "docsUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], CatalogConnectorDTO.prototype, "deprecationNote", void 0);
class CreateCatalogConnectorDTO {
    vendor;
    displayName;
    category;
    icon;
    authType;
    docsUrl;
    status;
    deprecationNote;
}
exports.CreateCatalogConnectorDTO = CreateCatalogConnectorDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: "Vendor slug, e.g. 'adp'" }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: connectorCategory_enum_1.ConnectorCategoryENUM }),
    (0, class_validator_1.IsEnum)(connectorCategory_enum_1.ConnectorCategoryENUM),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: connectorAuthType_enum_1.ConnectorAuthTypeENUM }),
    (0, class_validator_1.IsEnum)(connectorAuthType_enum_1.ConnectorAuthTypeENUM),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "authType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)(),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "docsUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: connectorStatus_enum_1.ConnectorStatusENUM }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(connectorStatus_enum_1.ConnectorStatusENUM),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "deprecationNote", void 0);
class UpdateCatalogConnectorDTO {
    displayName;
    icon;
    docsUrl;
    status;
    deprecationNote;
}
exports.UpdateCatalogConnectorDTO = UpdateCatalogConnectorDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)(),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "docsUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: connectorStatus_enum_1.ConnectorStatusENUM }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(connectorStatus_enum_1.ConnectorStatusENUM),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "deprecationNote", void 0);
