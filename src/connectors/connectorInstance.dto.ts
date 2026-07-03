import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEnum,
  IsISO8601,
  IsNotEmptyObject,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  registerDecorator,
  type ValidationArguments,
  type ValidationOptions,
  ValidatorConstraint,
  type ValidatorConstraintInterface,
} from 'class-validator';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum.js';
import { ConnectorStatusENUM } from '../shared/enums/connectorStatus.enum.js';
import { ConnectorEnvironmentENUM } from '../shared/enums/connectorEnvironment.enum.js';
import { CredentialTestStatusENUM } from '../shared/enums/credentialTestStatus.enum.js';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';

// DTO-PERF-001: credsJson/credsJsonPatch/metadata were the only client-JSON
// fields in the package with no @MaxJsonSize cap (12 other usages exist —
// flow graphs at 2MB, run payloads at 512KB, assist forms at 64KB). credsJson
// can legitimately carry a PEM cert + key pair (up to 16KB each per the ADP
// mTLS DTO) plus other fields, so this mirrors the assist-form ceiling rather
// than a tighter one.
const CREDS_JSON_MAX_BYTES = 64 * 1024;

// ─── Cross-field validator: credsJson and credsJsonPatch are mutually exclusive ─

/**
 * Fails when BOTH `credsJson` and `credsJsonPatch` are present on the same DTO.
 * Supplying both is ambiguous: use `credsJson` for full replacement, or
 * `credsJsonPatch` for a partial merge — never both at once.
 */
@ValidatorConstraint({ name: 'credsJsonMutuallyExclusive', async: false })
class CredsJsonMutuallyExclusiveConstraint implements ValidatorConstraintInterface {
  validate(value: unknown, args?: ValidationArguments): boolean {
    const obj = args?.object as Record<string, unknown> | undefined;
    if (!obj) return true;
    const hasCredsJson = value !== undefined && value !== null;
    const hasCredsJsonPatch = obj['credsJsonPatch'] !== undefined && obj['credsJsonPatch'] !== null;
    // Fail only when both are present simultaneously.
    return !(hasCredsJson && hasCredsJsonPatch);
  }

  defaultMessage(args?: ValidationArguments): string {
    const property = args?.property ?? 'credsJson';
    return `${property} and credsJsonPatch are mutually exclusive — provide one or the other, never both`;
  }
}

/**
 * Applies `CredsJsonMutuallyExclusiveConstraint` to the decorated property.
 * Place on `credsJson`; validation fails when `credsJsonPatch` is also present.
 */
export function IsCredsJsonMutuallyExclusive(validationOptions?: ValidationOptions): PropertyDecorator {
  return function (object: object, propertyName: string | symbol) {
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
  @ApiProperty({
    description: 'Catalog connector this instance binds to.',
    example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  connectorId!: string;

  @ApiProperty({
    description: 'User-facing instance name. Unique per (organizationId, name).',
    example: 'Production Slack',
    type: String,
    minLength: 1,
    maxLength: 100,
  })
  @IsString()
  @Length(1, 100)
  name!: string;

  @ApiPropertyOptional({
    description: 'Owning org SecretRef holding the credential. Required when connector authType !== NONE.',
    example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  @IsOptional()
  secretRefId?: string;

  @ApiPropertyOptional({
    description: 'Connector credentials JSON. Shape is validated per (connector.vendor, authType) on the service side (e.g. SftpCredentialsDTO for SFTP, GenericHttpBearerCredentialsDTO for generic_http+BEARER).',
    type: 'object',
    additionalProperties: true,
    example: { host: 'sftp.example.com', port: 22, username: 'svc', authMode: 'password', password: 'hunter2' },
  })
  @IsObject()
  @IsOptional()
  @MaxJsonSize(CREDS_JSON_MAX_BYTES)
  credsJson?: Record<string, unknown>;

  @ApiPropertyOptional({
    description: 'Per-instance auth scheme. Required only when the catalog connector has more than one allowedAuthTypes value (e.g. generic_http). Must be a member of connector.allowedAuthTypes.',
    enum: ConnectorAuthTypeENUM,
    enumName: 'ConnectorAuthTypeENUM',
    example: ConnectorAuthTypeENUM.BEARER,
  })
  @IsEnum(ConnectorAuthTypeENUM)
  @IsOptional()
  authType?: ConnectorAuthTypeENUM;

  @ApiPropertyOptional({
    description: 'Free-form per-vendor metadata (workspace ids, region, etc.). Stored verbatim as JSON.',
    type: 'object',
    additionalProperties: true,
    example: { workspaceId: 'T01ABCDEF', region: 'us-east-1' },
  })
  @IsObject()
  @IsOptional()
  @MaxJsonSize(CREDS_JSON_MAX_BYTES)
  metadata?: Record<string, unknown>;

  @ApiProperty({
    description: 'Deployment environment: SANDBOX for testing or PRODUCTION for live use.',
    enum: ConnectorEnvironmentENUM,
    enumName: 'ConnectorEnvironmentENUM',
    example: ConnectorEnvironmentENUM.PRODUCTION,
  })
  @IsEnum(ConnectorEnvironmentENUM)
  environment!: ConnectorEnvironmentENUM;

}

export class UpdateConnectorInstanceDTO {
  @ApiPropertyOptional({
    description: 'New user-facing instance name. Unique per (organizationId, name).',
    example: 'Production Slack (renamed)',
    type: String,
    minLength: 1,
    maxLength: 100,
  })
  @IsString()
  @IsOptional()
  @Length(1, 100)
  name?: string;

  @ApiPropertyOptional({
    description: 'Replacement SecretRef id. Required when connector authType !== NONE.',
    example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  @IsOptional()
  secretRefId?: string;

  @ApiPropertyOptional({
    description: 'Soft-disable flag. Disabled instances cause runs that reference them to fail at start.',
    example: true,
    type: Boolean,
  })
  @IsBoolean()
  @IsOptional()
  enabled?: boolean;

  @ApiPropertyOptional({
    description: 'Replacement connector credentials JSON. Shape is validated per (connector.vendor, authType) on the service side. Mutually exclusive with credsJsonPatch.',
    type: 'object',
    additionalProperties: true,
  })
  @IsCredsJsonMutuallyExclusive()
  @IsObject()
  @IsOptional()
  @MaxJsonSize(CREDS_JSON_MAX_BYTES)
  credsJson?: Record<string, unknown>;

  @ApiPropertyOptional({
    description: 'Replacement per-instance auth scheme. Permitted only when the catalog connector has more than one allowedAuthTypes value (e.g. generic_http). Must be a member of connector.allowedAuthTypes. Changing the authType requires credsJson too (the credential shape varies by mode).',
    enum: ConnectorAuthTypeENUM,
    enumName: 'ConnectorAuthTypeENUM',
    example: ConnectorAuthTypeENUM.BEARER,
  })
  @IsEnum(ConnectorAuthTypeENUM)
  @IsOptional()
  authType?: ConnectorAuthTypeENUM;

  @ApiPropertyOptional({
    description: 'Free-form per-vendor metadata. Replaces the existing object on PATCH.',
    type: 'object',
    additionalProperties: true,
    example: { workspaceId: 'T01ABCDEF', region: 'us-east-1' },
  })
  @IsObject()
  @IsOptional()
  @MaxJsonSize(CREDS_JSON_MAX_BYTES)
  metadata?: Record<string, unknown>;

  @ApiPropertyOptional({
    description: 'Deployment environment: SANDBOX for testing or PRODUCTION for live use.',
    enum: ConnectorEnvironmentENUM,
    enumName: 'ConnectorEnvironmentENUM',
    example: ConnectorEnvironmentENUM.PRODUCTION,
  })
  @IsEnum(ConnectorEnvironmentENUM)
  @IsOptional()
  environment?: ConnectorEnvironmentENUM;

  @ApiPropertyOptional({
    description: 'Credential verification status.',
    enum: CredentialTestStatusENUM,
    enumName: 'CredentialTestStatusENUM',
    example: CredentialTestStatusENUM.VERIFIED,
  })
  @IsEnum(CredentialTestStatusENUM)
  @IsOptional()
  lastTestStatus?: CredentialTestStatusENUM;

  @ApiPropertyOptional({
    description: 'ISO datetime when the credential was last tested.',
    example: '2026-05-17T20:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @IsISO8601()
  @IsOptional()
  lastTestedAt?: string;

  @ApiPropertyOptional({
    description:
      'Partial credential update — fields listed here are merged on top of the existing credsJson.' +
      ' The svc always performs a full Vault envelope rotation on patch (load current, merge, split, write new SecretRef).' +
      ' Mutually exclusive with credsJson: provide one or the other, never both.' +
      ' Use credsJson for full credential replacement (all fields at once).' +
      ' Must be a non-empty object.',
    type: 'object',
    additionalProperties: true,
    example: { clientId: 'new-client-id', region: 'eu-west-1' },
  })
  @IsNotEmptyObject()
  @IsOptional()
  @MaxJsonSize(CREDS_JSON_MAX_BYTES)
  credsJsonPatch?: Record<string, unknown>;
}

export class ConnectorInstanceRowDTO {
  @ApiProperty({
    description: 'Connector instance primary key.',
    example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
  })
  connectorInstanceId!: string;

  @ApiProperty({
    description: 'Owning organization id.',
    example: '11111111-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
  })
  organizationId!: string;

  @ApiProperty({
    description: 'Catalog connector this instance binds to.',
    example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
    type: String,
    format: 'uuid',
  })
  connectorId!: string;

  @ApiProperty({
    description: 'Vendor slug copied from the catalog Connector for display convenience.',
    example: 'slack',
    type: String,
  })
  connectorVendor!: string;

  @ApiProperty({
    description: 'Display name copied from the catalog Connector for display convenience.',
    example: 'Slack',
    type: String,
  })
  connectorDisplayName!: string;

  @ApiPropertyOptional({
    description: 'Icon copied from the catalog Connector; null if catalog has no icon.',
    example: 'slack',
    type: String,
    nullable: true,
  })
  connectorIcon!: string | null;

  @ApiProperty({
    description: 'Lifecycle status copied from the catalog Connector.',
    enum: ConnectorStatusENUM,
    enumName: 'ConnectorStatusENUM',
    example: ConnectorStatusENUM.GA,
  })
  connectorStatus!: ConnectorStatusENUM;

  @ApiProperty({
    description: 'Auth schemes permitted by the catalog connector. Copied for display convenience so the wizard can decide whether to show an auth-method picker without a second fetch.',
    enum: ConnectorAuthTypeENUM,
    enumName: 'ConnectorAuthTypeENUM',
    isArray: true,
    example: [ConnectorAuthTypeENUM.BOT_TOKEN],
  })
  connectorAllowedAuthTypes!: ConnectorAuthTypeENUM[];

  @ApiProperty({
    description: 'User-facing instance name.',
    example: 'Production Slack',
    type: String,
  })
  name!: string;

  @ApiPropertyOptional({
    description: 'Linked SecretRef id; null when the instance carries no sensitive credential (e.g. generic_http with authType=NONE).',
    example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  secretRefId!: string | null;

  @ApiPropertyOptional({
    description: 'Per-instance auth scheme (multi-auth vendors only). Null on instances of single-auth vendors; the runtime resolver falls back to connector.authType.',
    enum: ConnectorAuthTypeENUM,
    enumName: 'ConnectorAuthTypeENUM',
    example: ConnectorAuthTypeENUM.BEARER,
    nullable: true,
  })
  authType!: ConnectorAuthTypeENUM | null;

  @ApiProperty({
    description: 'Soft-disable flag. Disabled instances cause runs to fail at start.',
    example: true,
    type: Boolean,
  })
  enabled!: boolean;

  @ApiPropertyOptional({
    description: 'ISO datetime of the most recent vertex execution that referenced this instance; null if never used.',
    example: '2026-05-08T13:24:00.000Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  lastUsedAt!: string | null;

  @ApiProperty({
    description: 'ISO datetime when the instance was created.',
    example: '2026-05-01T09:12:00.000Z',
    type: String,
    format: 'date-time',
  })
  createdAt!: string;

  @ApiProperty({
    description: 'ISO datetime of the most recent update.',
    example: '2026-05-07T15:42:00.000Z',
    type: String,
    format: 'date-time',
  })
  updatedAt!: string;

  @ApiPropertyOptional({
    description: 'User id of the creator; null if created by the system.',
    example: 'aa11bb22-cc33-dd44-ee55-ff6677889900',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  createdBy!: string | null;

  @ApiProperty({
    description: 'Deployment environment: SANDBOX for testing or PRODUCTION for live use.',
    enum: ConnectorEnvironmentENUM,
    enumName: 'ConnectorEnvironmentENUM',
    example: ConnectorEnvironmentENUM.PRODUCTION,
  })
  environment!: ConnectorEnvironmentENUM;

  @ApiPropertyOptional({
    description: 'Credential verification status; null if never tested.',
    enum: CredentialTestStatusENUM,
    enumName: 'CredentialTestStatusENUM',
    example: CredentialTestStatusENUM.VERIFIED,
    nullable: true,
  })
  lastTestStatus!: CredentialTestStatusENUM | null;

  @ApiPropertyOptional({
    description: 'ISO datetime when the credential was last tested; null if never tested.',
    example: '2026-05-17T20:00:00.000Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  lastTestedAt!: string | null;

  @ApiPropertyOptional({
    description: 'Free-form per-vendor non-secret metadata (workspace ids, region, host/port, etc.). Mirrored from the credential split so the edit wizard can prefill non-secret fields; null if none.',
    type: 'object',
    additionalProperties: true,
    nullable: true,
    example: { workspaceId: 'T01ABCDEF', region: 'us-east-1' },
  })
  metadata!: Record<string, unknown> | null;
}
