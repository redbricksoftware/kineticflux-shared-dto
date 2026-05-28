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
exports.ConnectorInstance = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../shared/decorators");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const organization_entity_1 = require("../auth/organization.entity");
const secretRef_entity_1 = require("../secrets/secretRef.entity");
const connector_entity_1 = require("./connector.entity");
const connectorAuthType_enum_1 = require("../shared/enums/connectorAuthType.enum");
const connectorEnvironment_enum_1 = require("../shared/enums/connectorEnvironment.enum");
const credentialTestStatus_enum_1 = require("../shared/enums/credentialTestStatus.enum");
let ConnectorInstance = class ConnectorInstance {
    connectorInstanceId;
    organizationId;
    organization;
    connectorId;
    connector;
    name;
    secretRefId;
    authType;
    secretRef;
    enabled;
    lastUsedAt;
    metadata;
    environment;
    lastTestStatus;
    lastTestedAt;
    standardFields;
};
exports.ConnectorInstance = ConnectorInstance;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Connector instance primary key (UUID v4).',
        example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], ConnectorInstance.prototype, "connectorInstanceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning organization id.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    })
    // No standalone @Index here: the composite IX_connector_instances_org_connector
    // (organizationId, connectorId) covers org-only lookups via its leftmost prefix.
    ,
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstance.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Catalog connector this instance binds to.',
        example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstance.prototype, "connectorId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => connector_entity_1.Connector, { nullable: false, onDelete: 'RESTRICT' }),
    (0, typeorm_1.JoinColumn)({ name: 'connectorId', referencedColumnName: 'connectorId' }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "connector", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "User-facing instance name, e.g. 'Production Slack'. Unique per (organizationId, name).",
        example: 'Production Slack',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstance.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Linked SecretRef id. Null when the instance carries no sensitive credential (e.g. generic_http with authType=NONE).',
        example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "secretRefId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Per-instance auth scheme for connectors with multiple allowedAuthTypes (e.g. generic_http). Null on instances of single-auth vendors; the resolver falls back to connector.authType.',
        enum: connectorAuthType_enum_1.ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        example: connectorAuthType_enum_1.ConnectorAuthTypeENUM.BEARER,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: connectorAuthType_enum_1.ConnectorAuthTypeENUM, enumName: 'connectors_authtype_enum', nullable: true }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "authType", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => secretRef_entity_1.SecretRef, { nullable: true, onDelete: 'RESTRICT' }),
    (0, typeorm_1.JoinColumn)({ name: 'secretRefId', referencedColumnName: 'secretRefId' }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "secretRef", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Soft-disable flag. Runs that reference a disabled instance fail at start.',
        example: true,
        type: Boolean,
        default: true,
    }),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], ConnectorInstance.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Updated by the engine when a vertex referencing this instance starts a run; null if never used.',
        example: '2026-05-08T13:24:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "lastUsedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Free-form per-vendor metadata (workspace ids, region, etc.). Stored as JSONB.',
        type: 'object',
        additionalProperties: true,
        example: { workspaceId: 'T01ABCDEF', region: 'us-east-1' },
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Label-only environment marker (Sandbox vs Production). Does not affect runtime URLs.',
        enum: connectorEnvironment_enum_1.ConnectorEnvironmentENUM,
        enumName: 'ConnectorEnvironmentENUM',
        example: connectorEnvironment_enum_1.ConnectorEnvironmentENUM.PRODUCTION,
        default: connectorEnvironment_enum_1.ConnectorEnvironmentENUM.PRODUCTION,
    }),
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: connectorEnvironment_enum_1.ConnectorEnvironmentENUM,
        enumName: 'connector_instances_environment_enum',
        default: connectorEnvironment_enum_1.ConnectorEnvironmentENUM.PRODUCTION,
        nullable: false,
    }),
    __metadata("design:type", String)
], ConnectorInstance.prototype, "environment", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Outcome of the most recent credential Test. Null if the instance has never been tested.',
        enum: credentialTestStatus_enum_1.CredentialTestStatusENUM,
        enumName: 'CredentialTestStatusENUM',
        example: credentialTestStatus_enum_1.CredentialTestStatusENUM.VERIFIED,
        nullable: true,
    }),
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: credentialTestStatus_enum_1.CredentialTestStatusENUM,
        enumName: 'connector_instances_lastteststatus_enum',
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "lastTestStatus", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Timestamp of the most recent credential Test. Null if never tested.',
        example: '2026-05-17T20:00:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], ConnectorInstance.prototype, "lastTestedAt", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], ConnectorInstance.prototype, "standardFields", void 0);
exports.ConnectorInstance = ConnectorInstance = __decorate([
    (0, typeorm_1.Unique)('UQ_connector_instances_org_name', ['organizationId', 'name']),
    (0, typeorm_1.Index)('IX_connector_instances_org_connector', ['organizationId', 'connectorId']),
    (0, typeorm_1.Entity)('connector_instances')
], ConnectorInstance);
