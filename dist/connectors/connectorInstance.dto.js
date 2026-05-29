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
const connectorAuthType_enum_1 = require("../shared/enums/connectorAuthType.enum");
const connectorStatus_enum_1 = require("../shared/enums/connectorStatus.enum");
const connectorEnvironment_enum_1 = require("../shared/enums/connectorEnvironment.enum");
const credentialTestStatus_enum_1 = require("../shared/enums/credentialTestStatus.enum");
class CreateConnectorInstanceDTO {
    connectorId;
    name;
    secretRefId;
    credsJson;
    authType;
    metadata;
    environment;
    lastTestStatus;
    lastTestedAt;
}
exports.CreateConnectorInstanceDTO = CreateConnectorInstanceDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Catalog connector this instance binds to.',
        example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
        type: String,
        format: 'uuid',
    }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "connectorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User-facing instance name. Unique per (organizationId, name).',
        example: 'Production Slack',
        type: String,
        minLength: 1,
        maxLength: 100,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Owning org SecretRef holding the credential. Required when connector authType !== NONE.',
        example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "secretRefId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Connector credentials JSON. Shape is validated per (connector.vendor, authType) on the service side (e.g. SftpCredentialsDTO for SFTP, GenericHttpBearerCredentialsDTO for generic_http+BEARER).',
        type: 'object',
        additionalProperties: true,
        example: { host: 'sftp.example.com', port: 22, username: 'svc', authMode: 'password', password: 'hunter2' },
    }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateConnectorInstanceDTO.prototype, "credsJson", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Per-instance auth scheme. Required only when the catalog connector has more than one allowedAuthTypes value (e.g. generic_http). Must be a member of connector.allowedAuthTypes.',
        enum: connectorAuthType_enum_1.ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        example: connectorAuthType_enum_1.ConnectorAuthTypeENUM.BEARER,
    }),
    (0, class_validator_1.IsEnum)(connectorAuthType_enum_1.ConnectorAuthTypeENUM),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "authType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Free-form per-vendor metadata (workspace ids, region, etc.). Stored verbatim as JSON.',
        type: 'object',
        additionalProperties: true,
        example: { workspaceId: 'T01ABCDEF', region: 'us-east-1' },
    }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateConnectorInstanceDTO.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Deployment environment: SANDBOX for testing or PRODUCTION for live use.',
        enum: connectorEnvironment_enum_1.ConnectorEnvironmentENUM,
        enumName: 'ConnectorEnvironmentENUM',
        example: connectorEnvironment_enum_1.ConnectorEnvironmentENUM.PRODUCTION,
    }),
    (0, class_validator_1.IsEnum)(connectorEnvironment_enum_1.ConnectorEnvironmentENUM),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "environment", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Credential verification status; only set if the user ran a Test before Save.',
        enum: credentialTestStatus_enum_1.CredentialTestStatusENUM,
        enumName: 'CredentialTestStatusENUM',
        example: credentialTestStatus_enum_1.CredentialTestStatusENUM.VERIFIED,
    }),
    (0, class_validator_1.IsEnum)(credentialTestStatus_enum_1.CredentialTestStatusENUM),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "lastTestStatus", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ISO datetime when the credential was last tested; null if never tested.',
        example: '2026-05-17T20:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    (0, class_validator_1.IsISO8601)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "lastTestedAt", void 0);
class UpdateConnectorInstanceDTO {
    name;
    secretRefId;
    enabled;
    credsJson;
    authType;
    metadata;
    environment;
    lastTestStatus;
    lastTestedAt;
    credsJsonPatch;
}
exports.UpdateConnectorInstanceDTO = UpdateConnectorInstanceDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New user-facing instance name. Unique per (organizationId, name).',
        example: 'Production Slack (renamed)',
        type: String,
        minLength: 1,
        maxLength: 100,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], UpdateConnectorInstanceDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Replacement SecretRef id. Required when connector authType !== NONE.',
        example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateConnectorInstanceDTO.prototype, "secretRefId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Soft-disable flag. Disabled instances cause runs that reference them to fail at start.',
        example: true,
        type: Boolean,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateConnectorInstanceDTO.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Replacement connector credentials JSON. Shape is validated per (connector.vendor, authType) on the service side.',
        type: 'object',
        additionalProperties: true,
    }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], UpdateConnectorInstanceDTO.prototype, "credsJson", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Replacement per-instance auth scheme. Permitted only when the catalog connector has more than one allowedAuthTypes value (e.g. generic_http). Must be a member of connector.allowedAuthTypes. Changing the authType requires credsJson too (the credential shape varies by mode).',
        enum: connectorAuthType_enum_1.ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        example: connectorAuthType_enum_1.ConnectorAuthTypeENUM.BEARER,
    }),
    (0, class_validator_1.IsEnum)(connectorAuthType_enum_1.ConnectorAuthTypeENUM),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateConnectorInstanceDTO.prototype, "authType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Free-form per-vendor metadata. Replaces the existing object on PATCH.',
        type: 'object',
        additionalProperties: true,
        example: { workspaceId: 'T01ABCDEF', region: 'us-east-1' },
    }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], UpdateConnectorInstanceDTO.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Deployment environment: SANDBOX for testing or PRODUCTION for live use.',
        enum: connectorEnvironment_enum_1.ConnectorEnvironmentENUM,
        enumName: 'ConnectorEnvironmentENUM',
        example: connectorEnvironment_enum_1.ConnectorEnvironmentENUM.PRODUCTION,
    }),
    (0, class_validator_1.IsEnum)(connectorEnvironment_enum_1.ConnectorEnvironmentENUM),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateConnectorInstanceDTO.prototype, "environment", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Credential verification status.',
        enum: credentialTestStatus_enum_1.CredentialTestStatusENUM,
        enumName: 'CredentialTestStatusENUM',
        example: credentialTestStatus_enum_1.CredentialTestStatusENUM.VERIFIED,
    }),
    (0, class_validator_1.IsEnum)(credentialTestStatus_enum_1.CredentialTestStatusENUM),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateConnectorInstanceDTO.prototype, "lastTestStatus", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ISO datetime when the credential was last tested.',
        example: '2026-05-17T20:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    (0, class_validator_1.IsISO8601)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateConnectorInstanceDTO.prototype, "lastTestedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Partial credential update — fields listed here are merged on top of the existing credsJson.' +
            ' The svc always performs a full Vault envelope rotation on patch (load current, merge, split, write new SecretRef).' +
            ' Mutually exclusive with credsJson: provide one or the other, never both.' +
            ' Use credsJson for full credential replacement (all fields at once).' +
            ' Must be a non-empty object.',
        type: 'object',
        additionalProperties: true,
        example: { clientId: 'new-client-id', region: 'eu-west-1' },
    }),
    (0, class_validator_1.IsNotEmptyObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], UpdateConnectorInstanceDTO.prototype, "credsJsonPatch", void 0);
class ConnectorInstanceRowDTO {
    connectorInstanceId;
    organizationId;
    connectorId;
    connectorVendor;
    connectorDisplayName;
    connectorIcon;
    connectorStatus;
    connectorAllowedAuthTypes;
    name;
    secretRefId;
    authType;
    enabled;
    lastUsedAt;
    createdAt;
    updatedAt;
    createdBy;
    environment;
    lastTestStatus;
    lastTestedAt;
    metadata;
}
exports.ConnectorInstanceRowDTO = ConnectorInstanceRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Connector instance primary key.',
        example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorInstanceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning organization id.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Catalog connector this instance binds to.',
        example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vendor slug copied from the catalog Connector for display convenience.',
        example: 'slack',
        type: String,
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorVendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display name copied from the catalog Connector for display convenience.',
        example: 'Slack',
        type: String,
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorDisplayName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Icon copied from the catalog Connector; null if catalog has no icon.',
        example: 'slack',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "connectorIcon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Lifecycle status copied from the catalog Connector.',
        enum: connectorStatus_enum_1.ConnectorStatusENUM,
        enumName: 'ConnectorStatusENUM',
        example: connectorStatus_enum_1.ConnectorStatusENUM.GA,
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Auth schemes permitted by the catalog connector. Copied for display convenience so the wizard can decide whether to show an auth-method picker without a second fetch.',
        enum: connectorAuthType_enum_1.ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        isArray: true,
        example: [connectorAuthType_enum_1.ConnectorAuthTypeENUM.BOT_TOKEN],
    }),
    __metadata("design:type", Array)
], ConnectorInstanceRowDTO.prototype, "connectorAllowedAuthTypes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User-facing instance name.',
        example: 'Production Slack',
        type: String,
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Linked SecretRef id; null when the instance carries no sensitive credential (e.g. generic_http with authType=NONE).',
        example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "secretRefId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Per-instance auth scheme (multi-auth vendors only). Null on instances of single-auth vendors; the runtime resolver falls back to connector.authType.',
        enum: connectorAuthType_enum_1.ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        example: connectorAuthType_enum_1.ConnectorAuthTypeENUM.BEARER,
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "authType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Soft-disable flag. Disabled instances cause runs to fail at start.',
        example: true,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], ConnectorInstanceRowDTO.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ISO datetime of the most recent vertex execution that referenced this instance; null if never used.',
        example: '2026-05-08T13:24:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "lastUsedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO datetime when the instance was created.',
        example: '2026-05-01T09:12:00.000Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO datetime of the most recent update.',
        example: '2026-05-07T15:42:00.000Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'User id of the creator; null if created by the system.',
        example: 'aa11bb22-cc33-dd44-ee55-ff6677889900',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Deployment environment: SANDBOX for testing or PRODUCTION for live use.',
        enum: connectorEnvironment_enum_1.ConnectorEnvironmentENUM,
        enumName: 'ConnectorEnvironmentENUM',
        example: connectorEnvironment_enum_1.ConnectorEnvironmentENUM.PRODUCTION,
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "environment", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Credential verification status; null if never tested.',
        enum: credentialTestStatus_enum_1.CredentialTestStatusENUM,
        enumName: 'CredentialTestStatusENUM',
        example: credentialTestStatus_enum_1.CredentialTestStatusENUM.VERIFIED,
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "lastTestStatus", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ISO datetime when the credential was last tested; null if never tested.',
        example: '2026-05-17T20:00:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "lastTestedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Free-form per-vendor non-secret metadata (workspace ids, region, host/port, etc.). Mirrored from the credential split so the edit wizard can prefill non-secret fields; null if none.',
        type: 'object',
        additionalProperties: true,
        nullable: true,
        example: { workspaceId: 'T01ABCDEF', region: 'us-east-1' },
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "metadata", void 0);
