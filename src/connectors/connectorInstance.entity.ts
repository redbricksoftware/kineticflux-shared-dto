import { Column, Entity, Index, JoinColumn, ManyToOne, Relation, Unique } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Organization } from '../auth/organization.entity.js';
import { SecretRef } from '../secrets/secretRef.entity.js';
import { Connector } from './connector.entity.js';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum.js';
import { ConnectorEnvironmentENUM } from '../shared/enums/connectorEnvironment.enum.js';
import { CredentialTestStatusENUM } from '../shared/enums/credentialTestStatus.enum.js';

@Unique('UQ_connector_instances_org_name', ['organizationId', 'name'])
@Index('IX_connector_instances_org_connector', ['organizationId', 'connectorId'])
@Entity('connector_instances')
export class ConnectorInstance {
  @ApiProperty({
    description: 'Connector instance primary key (UUID v7).',
    example: '018f1a2b-3c4d-7e5f-9a0b-1c2d3e4f5a6b',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  connectorInstanceId!: string;

  @ApiProperty({
    description: 'Owning organization id.',
    example: '11111111-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
  })
  // No standalone @Index here: the composite IX_connector_instances_org_connector
  // (organizationId, connectorId) covers org-only lookups via its leftmost prefix.
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({
    description: 'Catalog connector this instance binds to.',
    example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
    type: String,
    format: 'uuid',
  })
  // N12: retained — NOT redundant with the composite IX_connector_instances_org_connector.
  // connectorId is that composite's SECOND column, so the composite cannot serve
  // connectorId-only access. This standalone index backs the FK to connectors
  // (onDelete: RESTRICT delete-check) and catalog-side "instances binding to
  // connector X" lookups.
  @Index()
  @Column({ type: 'uuid', nullable: false })
  connectorId!: string;

  @ManyToOne(() => Connector, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'connectorId', referencedColumnName: 'connectorId' })
  connector!: Relation<Connector>;

  @ApiProperty({
    description: "User-facing instance name, e.g. 'Production Slack'. Unique per (organizationId, name).",
    example: 'Production Slack',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  name!: string;

  @ApiPropertyOptional({
    description: 'Linked SecretRef id. Null when the instance carries no sensitive credential (e.g. generic_http with authType=NONE).',
    example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  // M2: index the RESTRICT FK to secret_refs so deleting a SecretRef doesn't
  // seq-scan connector_instances on the referential-action check.
  @Index()
  @Column({ type: 'uuid', nullable: true })
  secretRefId!: string | null;

  @ApiPropertyOptional({
    description: 'Per-instance auth scheme for connectors with multiple allowedAuthTypes (e.g. generic_http). Null on instances of single-auth vendors; the resolver falls back to connector.authType.',
    enum: ConnectorAuthTypeENUM,
    enumName: 'ConnectorAuthTypeENUM',
    example: ConnectorAuthTypeENUM.BEARER,
    nullable: true,
  })
  @Column({ type: 'enum', enum: ConnectorAuthTypeENUM, enumName: 'connectors_authtype_enum', nullable: true })
  authType!: ConnectorAuthTypeENUM | null;

  @ManyToOne(() => SecretRef, { nullable: true, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'secretRefId', referencedColumnName: 'secretRefId' })
  secretRef!: Relation<SecretRef> | null;

  @ApiProperty({
    description: 'Soft-disable flag. Runs that reference a disabled instance fail at start.',
    example: true,
    type: Boolean,
    default: true,
  })
  @Column({ type: 'boolean', default: true })
  enabled!: boolean;

  @ApiPropertyOptional({
    description: 'Updated by the engine when a vertex referencing this instance starts a run; null if never used.',
    example: '2026-05-08T13:24:00.000Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @Column({ type: 'timestamptz', nullable: true })
  lastUsedAt!: Date | null;

  @ApiPropertyOptional({
    description: 'Free-form per-vendor metadata (workspace ids, region, etc.). Stored as JSONB.',
    type: 'object',
    additionalProperties: true,
    example: { workspaceId: 'T01ABCDEF', region: 'us-east-1' },
    nullable: true,
  })
  @Column({ type: 'jsonb', nullable: true })
  metadata!: Record<string, unknown> | null;

  @ApiProperty({
    description: 'Label-only environment marker (Sandbox vs Production). Does not affect runtime URLs.',
    enum: ConnectorEnvironmentENUM,
    enumName: 'ConnectorEnvironmentENUM',
    example: ConnectorEnvironmentENUM.PRODUCTION,
    default: ConnectorEnvironmentENUM.PRODUCTION,
  })
  @Column({
    type: 'enum',
    enum: ConnectorEnvironmentENUM,
    enumName: 'connector_instances_environment_enum',
    default: ConnectorEnvironmentENUM.PRODUCTION,
    nullable: false,
  })
  environment!: ConnectorEnvironmentENUM;

  @ApiPropertyOptional({
    description: 'Outcome of the most recent credential Test. Null if the instance has never been tested.',
    enum: CredentialTestStatusENUM,
    enumName: 'CredentialTestStatusENUM',
    example: CredentialTestStatusENUM.VERIFIED,
    nullable: true,
  })
  @Column({
    type: 'enum',
    enum: CredentialTestStatusENUM,
    enumName: 'connector_instances_lastteststatus_enum',
    nullable: true,
  })
  lastTestStatus!: CredentialTestStatusENUM | null;

  @ApiPropertyOptional({
    description: 'Timestamp of the most recent credential Test. Null if never tested.',
    example: '2026-05-17T20:00:00.000Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @Column({ type: 'timestamptz', nullable: true })
  lastTestedAt!: Date | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
