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
import { IsBoolean, IsEnum, IsISO8601, IsNotEmptyObject, IsObject, IsOptional, IsString, IsUUID, Length, registerDecorator, ValidatorConstraint, } from 'class-validator';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum.js';
import { ConnectorStatusENUM } from '../shared/enums/connectorStatus.enum.js';
import { ConnectorEnvironmentENUM } from '../shared/enums/connectorEnvironment.enum.js';
import { CredentialTestStatusENUM } from '../shared/enums/credentialTestStatus.enum.js';
// ─── Cross-field validator: credsJson and credsJsonPatch are mutually exclusive ─
/**
 * Fails when BOTH `credsJson` and `credsJsonPatch` are present on the same DTO.
 * Supplying both is ambiguous: use `credsJson` for full replacement, or
 * `credsJsonPatch` for a partial merge — never both at once.
 */
let CredsJsonMutuallyExclusiveConstraint = class CredsJsonMutuallyExclusiveConstraint {
    validate(value, args) {
        const obj = args?.object;
        if (!obj)
            return true;
        const hasCredsJson = value !== undefined && value !== null;
        const hasCredsJsonPatch = obj['credsJsonPatch'] !== undefined && obj['credsJsonPatch'] !== null;
        // Fail only when both are present simultaneously.
        return !(hasCredsJson && hasCredsJsonPatch);
    }
    defaultMessage(args) {
        const property = args?.property ?? 'credsJson';
        return `${property} and credsJsonPatch are mutually exclusive — provide one or the other, never both`;
    }
};
CredsJsonMutuallyExclusiveConstraint = __decorate([
    ValidatorConstraint({ name: 'credsJsonMutuallyExclusive', async: false })
], CredsJsonMutuallyExclusiveConstraint);
/**
 * Applies `CredsJsonMutuallyExclusiveConstraint` to the decorated property.
 * Place on `credsJson`; validation fails when `credsJsonPatch` is also present.
 */
export function IsCredsJsonMutuallyExclusive(validationOptions) {
    return function (object, propertyName) {
        registerDecorator({
            name: 'credsJsonMutuallyExclusive',
            target: object.constructor,
            propertyName: String(propertyName),
            constraints: [],
            options: validationOptions,
            validator: CredsJsonMutuallyExclusiveConstraint,
        });
    };
}
export class CreateConnectorInstanceDTO {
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
__decorate([
    ApiProperty({
        description: 'Catalog connector this instance binds to.',
        example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
        type: String,
        format: 'uuid',
    }),
    IsUUID(),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "connectorId", void 0);
__decorate([
    ApiProperty({
        description: 'User-facing instance name. Unique per (organizationId, name).',
        example: 'Production Slack',
        type: String,
        minLength: 1,
        maxLength: 100,
    }),
    IsString(),
    Length(1, 100),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Owning org SecretRef holding the credential. Required when connector authType !== NONE.',
        example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    IsUUID(),
    IsOptional(),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "secretRefId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Connector credentials JSON. Shape is validated per (connector.vendor, authType) on the service side (e.g. SftpCredentialsDTO for SFTP, GenericHttpBearerCredentialsDTO for generic_http+BEARER).',
        type: 'object',
        additionalProperties: true,
        example: { host: 'sftp.example.com', port: 22, username: 'svc', authMode: 'password', password: 'hunter2' },
    }),
    IsObject(),
    IsOptional(),
    __metadata("design:type", Object)
], CreateConnectorInstanceDTO.prototype, "credsJson", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Per-instance auth scheme. Required only when the catalog connector has more than one allowedAuthTypes value (e.g. generic_http). Must be a member of connector.allowedAuthTypes.',
        enum: ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        example: ConnectorAuthTypeENUM.BEARER,
    }),
    IsEnum(ConnectorAuthTypeENUM),
    IsOptional(),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "authType", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Free-form per-vendor metadata (workspace ids, region, etc.). Stored verbatim as JSON.',
        type: 'object',
        additionalProperties: true,
        example: { workspaceId: 'T01ABCDEF', region: 'us-east-1' },
    }),
    IsObject(),
    IsOptional(),
    __metadata("design:type", Object)
], CreateConnectorInstanceDTO.prototype, "metadata", void 0);
__decorate([
    ApiProperty({
        description: 'Deployment environment: SANDBOX for testing or PRODUCTION for live use.',
        enum: ConnectorEnvironmentENUM,
        enumName: 'ConnectorEnvironmentENUM',
        example: ConnectorEnvironmentENUM.PRODUCTION,
    }),
    IsEnum(ConnectorEnvironmentENUM),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "environment", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Credential verification status; only set if the user ran a Test before Save.',
        enum: CredentialTestStatusENUM,
        enumName: 'CredentialTestStatusENUM',
        example: CredentialTestStatusENUM.VERIFIED,
    }),
    IsEnum(CredentialTestStatusENUM),
    IsOptional(),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "lastTestStatus", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ISO datetime when the credential was last tested; null if never tested.',
        example: '2026-05-17T20:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    IsISO8601(),
    IsOptional(),
    __metadata("design:type", String)
], CreateConnectorInstanceDTO.prototype, "lastTestedAt", void 0);
export class UpdateConnectorInstanceDTO {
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
__decorate([
    ApiPropertyOptional({
        description: 'New user-facing instance name. Unique per (organizationId, name).',
        example: 'Production Slack (renamed)',
        type: String,
        minLength: 1,
        maxLength: 100,
    }),
    IsString(),
    IsOptional(),
    Length(1, 100),
    __metadata("design:type", String)
], UpdateConnectorInstanceDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Replacement SecretRef id. Required when connector authType !== NONE.',
        example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    IsUUID(),
    IsOptional(),
    __metadata("design:type", String)
], UpdateConnectorInstanceDTO.prototype, "secretRefId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Soft-disable flag. Disabled instances cause runs that reference them to fail at start.',
        example: true,
        type: Boolean,
    }),
    IsBoolean(),
    IsOptional(),
    __metadata("design:type", Boolean)
], UpdateConnectorInstanceDTO.prototype, "enabled", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Replacement connector credentials JSON. Shape is validated per (connector.vendor, authType) on the service side. Mutually exclusive with credsJsonPatch.',
        type: 'object',
        additionalProperties: true,
    }),
    IsCredsJsonMutuallyExclusive(),
    IsObject(),
    IsOptional(),
    __metadata("design:type", Object)
], UpdateConnectorInstanceDTO.prototype, "credsJson", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Replacement per-instance auth scheme. Permitted only when the catalog connector has more than one allowedAuthTypes value (e.g. generic_http). Must be a member of connector.allowedAuthTypes. Changing the authType requires credsJson too (the credential shape varies by mode).',
        enum: ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        example: ConnectorAuthTypeENUM.BEARER,
    }),
    IsEnum(ConnectorAuthTypeENUM),
    IsOptional(),
    __metadata("design:type", String)
], UpdateConnectorInstanceDTO.prototype, "authType", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Free-form per-vendor metadata. Replaces the existing object on PATCH.',
        type: 'object',
        additionalProperties: true,
        example: { workspaceId: 'T01ABCDEF', region: 'us-east-1' },
    }),
    IsObject(),
    IsOptional(),
    __metadata("design:type", Object)
], UpdateConnectorInstanceDTO.prototype, "metadata", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Deployment environment: SANDBOX for testing or PRODUCTION for live use.',
        enum: ConnectorEnvironmentENUM,
        enumName: 'ConnectorEnvironmentENUM',
        example: ConnectorEnvironmentENUM.PRODUCTION,
    }),
    IsEnum(ConnectorEnvironmentENUM),
    IsOptional(),
    __metadata("design:type", String)
], UpdateConnectorInstanceDTO.prototype, "environment", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Credential verification status.',
        enum: CredentialTestStatusENUM,
        enumName: 'CredentialTestStatusENUM',
        example: CredentialTestStatusENUM.VERIFIED,
    }),
    IsEnum(CredentialTestStatusENUM),
    IsOptional(),
    __metadata("design:type", String)
], UpdateConnectorInstanceDTO.prototype, "lastTestStatus", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ISO datetime when the credential was last tested.',
        example: '2026-05-17T20:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    IsISO8601(),
    IsOptional(),
    __metadata("design:type", String)
], UpdateConnectorInstanceDTO.prototype, "lastTestedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Partial credential update — fields listed here are merged on top of the existing credsJson.' +
            ' The svc always performs a full Vault envelope rotation on patch (load current, merge, split, write new SecretRef).' +
            ' Mutually exclusive with credsJson: provide one or the other, never both.' +
            ' Use credsJson for full credential replacement (all fields at once).' +
            ' Must be a non-empty object.',
        type: 'object',
        additionalProperties: true,
        example: { clientId: 'new-client-id', region: 'eu-west-1' },
    }),
    IsNotEmptyObject(),
    IsOptional(),
    __metadata("design:type", Object)
], UpdateConnectorInstanceDTO.prototype, "credsJsonPatch", void 0);
export class ConnectorInstanceRowDTO {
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
__decorate([
    ApiProperty({
        description: 'Connector instance primary key.',
        example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorInstanceId", void 0);
__decorate([
    ApiProperty({
        description: 'Owning organization id.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({
        description: 'Catalog connector this instance binds to.',
        example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorId", void 0);
__decorate([
    ApiProperty({
        description: 'Vendor slug copied from the catalog Connector for display convenience.',
        example: 'slack',
        type: String,
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorVendor", void 0);
__decorate([
    ApiProperty({
        description: 'Display name copied from the catalog Connector for display convenience.',
        example: 'Slack',
        type: String,
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorDisplayName", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Icon copied from the catalog Connector; null if catalog has no icon.',
        example: 'slack',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "connectorIcon", void 0);
__decorate([
    ApiProperty({
        description: 'Lifecycle status copied from the catalog Connector.',
        enum: ConnectorStatusENUM,
        enumName: 'ConnectorStatusENUM',
        example: ConnectorStatusENUM.GA,
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "connectorStatus", void 0);
__decorate([
    ApiProperty({
        description: 'Auth schemes permitted by the catalog connector. Copied for display convenience so the wizard can decide whether to show an auth-method picker without a second fetch.',
        enum: ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        isArray: true,
        example: [ConnectorAuthTypeENUM.BOT_TOKEN],
    }),
    __metadata("design:type", Array)
], ConnectorInstanceRowDTO.prototype, "connectorAllowedAuthTypes", void 0);
__decorate([
    ApiProperty({
        description: 'User-facing instance name.',
        example: 'Production Slack',
        type: String,
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Linked SecretRef id; null when the instance carries no sensitive credential (e.g. generic_http with authType=NONE).',
        example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "secretRefId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Per-instance auth scheme (multi-auth vendors only). Null on instances of single-auth vendors; the runtime resolver falls back to connector.authType.',
        enum: ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        example: ConnectorAuthTypeENUM.BEARER,
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "authType", void 0);
__decorate([
    ApiProperty({
        description: 'Soft-disable flag. Disabled instances cause runs to fail at start.',
        example: true,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], ConnectorInstanceRowDTO.prototype, "enabled", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ISO datetime of the most recent vertex execution that referenced this instance; null if never used.',
        example: '2026-05-08T13:24:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "lastUsedAt", void 0);
__decorate([
    ApiProperty({
        description: 'ISO datetime when the instance was created.',
        example: '2026-05-01T09:12:00.000Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({
        description: 'ISO datetime of the most recent update.',
        example: '2026-05-07T15:42:00.000Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "updatedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'User id of the creator; null if created by the system.',
        example: 'aa11bb22-cc33-dd44-ee55-ff6677889900',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "createdBy", void 0);
__decorate([
    ApiProperty({
        description: 'Deployment environment: SANDBOX for testing or PRODUCTION for live use.',
        enum: ConnectorEnvironmentENUM,
        enumName: 'ConnectorEnvironmentENUM',
        example: ConnectorEnvironmentENUM.PRODUCTION,
    }),
    __metadata("design:type", String)
], ConnectorInstanceRowDTO.prototype, "environment", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Credential verification status; null if never tested.',
        enum: CredentialTestStatusENUM,
        enumName: 'CredentialTestStatusENUM',
        example: CredentialTestStatusENUM.VERIFIED,
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "lastTestStatus", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ISO datetime when the credential was last tested; null if never tested.',
        example: '2026-05-17T20:00:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "lastTestedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Free-form per-vendor non-secret metadata (workspace ids, region, host/port, etc.). Mirrored from the credential split so the edit wizard can prefill non-secret fields; null if none.',
        type: 'object',
        additionalProperties: true,
        nullable: true,
        example: { workspaceId: 'T01ABCDEF', region: 'us-east-1' },
    }),
    __metadata("design:type", Object)
], ConnectorInstanceRowDTO.prototype, "metadata", void 0);
