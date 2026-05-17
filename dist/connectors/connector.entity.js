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
exports.Connector = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../shared/decorators");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const connectorAuthType_enum_1 = require("../shared/enums/connectorAuthType.enum");
const connectorCategory_enum_1 = require("../shared/enums/connectorCategory.enum");
const connectorStatus_enum_1 = require("../shared/enums/connectorStatus.enum");
let Connector = class Connector {
    connectorId;
    vendor;
    displayName;
    category;
    icon;
    authType;
    allowedAuthTypes;
    docsUrl;
    status;
    deprecationNote;
    standardFields;
};
exports.Connector = Connector;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Catalog connector primary key (UUID v4).',
        example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], Connector.prototype, "connectorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Vendor slug, e.g. 'adp', 'slack'. Matches ComponentManifestDTO.vendor.",
        example: 'slack',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], Connector.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User-facing display name shown in the catalog UI.',
        example: 'Slack',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], Connector.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Catalog grouping for the connector picker.',
        enum: connectorCategory_enum_1.ConnectorCategoryENUM,
        enumName: 'ConnectorCategoryENUM',
        example: connectorCategory_enum_1.ConnectorCategoryENUM.COMMUNICATIONS,
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: connectorCategory_enum_1.ConnectorCategoryENUM, enumName: 'connectors_category_enum', nullable: false }),
    __metadata("design:type", String)
], Connector.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Lucide icon name or vendor logo identifier; null if no icon is set.',
        example: 'slack',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Connector.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Default authentication scheme for this connector. For single-auth vendors this is the only value an instance can use. For multi-auth vendors (e.g. generic_http) it equals allowedAuthTypes[0] and serves as the catalog default; the resolver reads instance.authType when allowedAuthTypes.length > 1.',
        enum: connectorAuthType_enum_1.ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        example: connectorAuthType_enum_1.ConnectorAuthTypeENUM.OAUTH2,
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: connectorAuthType_enum_1.ConnectorAuthTypeENUM, enumName: 'connectors_authtype_enum', nullable: false }),
    __metadata("design:type", String)
], Connector.prototype, "authType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Auth schemes this connector permits per instance. Always non-empty. Single-auth vendors have one entry equal to authType; multi-auth vendors (e.g. generic_http) carry the full allowed set. The wizard renders an auth-method picker when length > 1.',
        enum: connectorAuthType_enum_1.ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        isArray: true,
        example: [connectorAuthType_enum_1.ConnectorAuthTypeENUM.BOT_TOKEN],
    }),
    (0, typeorm_1.Column)({ type: 'text', array: true, nullable: false, default: [] }),
    __metadata("design:type", Array)
], Connector.prototype, "allowedAuthTypes", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Public docs landing page URL; null if no docs are linked.',
        example: 'https://api.slack.com/',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Connector.prototype, "docsUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Lifecycle / readiness status of the connector in the catalog. Defaults to GA.',
        enum: connectorStatus_enum_1.ConnectorStatusENUM,
        enumName: 'ConnectorStatusENUM',
        default: connectorStatus_enum_1.ConnectorStatusENUM.GA,
        example: connectorStatus_enum_1.ConnectorStatusENUM.GA,
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: connectorStatus_enum_1.ConnectorStatusENUM, enumName: 'connectors_status_enum', nullable: false, default: connectorStatus_enum_1.ConnectorStatusENUM.GA }),
    __metadata("design:type", String)
], Connector.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Shown in UI when status = DEPRECATED; null otherwise.',
        example: 'Use the Slack v2 connector instead.',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Connector.prototype, "deprecationNote", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], Connector.prototype, "standardFields", void 0);
exports.Connector = Connector = __decorate([
    (0, typeorm_1.Unique)('UQ_connectors_vendor', ['vendor']),
    (0, typeorm_1.Entity)('connectors')
], Connector);
