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
    allowedAuthTypes;
    status;
    docsUrl;
    deprecationNote;
}
exports.CatalogConnectorDTO = CatalogConnectorDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Catalog connector primary key (UUID v4).',
        example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "connectorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Vendor slug. Lowercase, kebab/snake; matches ComponentManifestDTO.vendor (e.g. 'adp', 'slack').",
        example: 'slack',
        type: String,
    }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User-facing display name shown in the catalog UI.',
        example: 'Slack',
        type: String,
    }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Catalog grouping for the connector picker.',
        enum: connectorCategory_enum_1.ConnectorCategoryENUM,
        enumName: 'ConnectorCategoryENUM',
        example: connectorCategory_enum_1.ConnectorCategoryENUM.COMMUNICATIONS,
    }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Lucide icon name or vendor logo identifier; null if no icon is set.',
        example: 'slack',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], CatalogConnectorDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Default authentication scheme for this connector. For single-auth vendors this is the only value an instance can use. For multi-auth vendors (e.g. generic_http) it equals allowedAuthTypes[0]; the wizard reads allowedAuthTypes to render the auth-method picker.',
        enum: connectorAuthType_enum_1.ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        example: connectorAuthType_enum_1.ConnectorAuthTypeENUM.OAUTH2,
    }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "authType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Auth schemes this connector permits per instance. Always non-empty. Single-auth vendors have one entry equal to authType; multi-auth vendors (e.g. generic_http) carry the full allowed set. The wizard renders an auth-method picker when length > 1.',
        enum: connectorAuthType_enum_1.ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        isArray: true,
        example: [connectorAuthType_enum_1.ConnectorAuthTypeENUM.BOT_TOKEN],
    }),
    __metadata("design:type", Array)
], CatalogConnectorDTO.prototype, "allowedAuthTypes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Lifecycle / readiness status of the connector in the catalog.',
        enum: connectorStatus_enum_1.ConnectorStatusENUM,
        enumName: 'ConnectorStatusENUM',
        example: connectorStatus_enum_1.ConnectorStatusENUM.GA,
    }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Public docs landing page URL; null if no docs are linked.',
        example: 'https://api.slack.com/',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], CatalogConnectorDTO.prototype, "docsUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'User-facing message shown when status = DEPRECATED; null otherwise.',
        example: 'Use the Slack v2 connector instead.',
        type: String,
        nullable: true,
    }),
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
    (0, swagger_1.ApiProperty)({
        description: "Vendor slug, e.g. 'adp', 'slack'. Lowercase, must match ComponentManifestDTO.vendor.",
        example: 'adp',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User-facing display name shown in the catalog UI.',
        example: 'ADP Workforce Now',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Catalog grouping for the connector picker.',
        enum: connectorCategory_enum_1.ConnectorCategoryENUM,
        enumName: 'ConnectorCategoryENUM',
        example: connectorCategory_enum_1.ConnectorCategoryENUM.HR_PAYROLL,
    }),
    (0, class_validator_1.IsEnum)(connectorCategory_enum_1.ConnectorCategoryENUM),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Lucide icon name or vendor logo identifier.',
        example: 'building-2',
        type: String,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Authentication scheme expected when an instance is created for this connector.',
        enum: connectorAuthType_enum_1.ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        example: connectorAuthType_enum_1.ConnectorAuthTypeENUM.OAUTH2,
    }),
    (0, class_validator_1.IsEnum)(connectorAuthType_enum_1.ConnectorAuthTypeENUM),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "authType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Public docs landing page URL.',
        example: 'https://developers.adp.com/',
        type: String,
        format: 'uri',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)({ require_protocol: true, protocols: ['http', 'https'] }),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "docsUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Lifecycle / readiness status. Defaults to GA when omitted.',
        enum: connectorStatus_enum_1.ConnectorStatusENUM,
        enumName: 'ConnectorStatusENUM',
        example: connectorStatus_enum_1.ConnectorStatusENUM.BETA,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(connectorStatus_enum_1.ConnectorStatusENUM),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'User-facing message shown when status = DEPRECATED.',
        example: 'Use the ADP v2 connector instead.',
        type: String,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(4000),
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
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New display name shown in the catalog UI.',
        example: 'ADP Workforce Now (Production)',
        type: String,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Lucide icon name or vendor logo identifier.',
        example: 'building-2',
        type: String,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Public docs landing page URL.',
        example: 'https://developers.adp.com/',
        type: String,
        format: 'uri',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)({ require_protocol: true, protocols: ['http', 'https'] }),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "docsUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Lifecycle / readiness status of the connector.',
        enum: connectorStatus_enum_1.ConnectorStatusENUM,
        enumName: 'ConnectorStatusENUM',
        example: connectorStatus_enum_1.ConnectorStatusENUM.DEPRECATED,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(connectorStatus_enum_1.ConnectorStatusENUM),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'User-facing message shown when status = DEPRECATED.',
        example: 'Use the ADP v2 connector instead.',
        type: String,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(4000),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "deprecationNote", void 0);
