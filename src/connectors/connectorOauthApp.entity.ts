import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, Index } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';

/**
 * Platform-scoped OAuth app registration for one connector vendor — one row
 * per vendor per deployment, NO organizationId. Secrets (clientId,
 * clientSecret, signingSecret) live in Vault at `credentialsVaultPath`; this
 * row carries only non-secret deployment config. Spec:
 * meta/docs/superpowers/specs/2026-08-21-connector-oauth-app-credential-store-design.md
 */
@Entity('connector_oauth_apps')
export class ConnectorOauthApp {
  @ApiProperty({ description: 'Primary key.', type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  connectorOauthAppId!: string;

  @ApiProperty({ description: "Vendor slug ('zendesk', 'monday'). Unique — one OAuth app per vendor per deployment.", example: 'zendesk', type: String })
  @Index({ unique: true })
  @Column({ type: 'text', nullable: false })
  vendor!: string;

  @ApiPropertyOptional({ description: 'Vault KV suffix holding {clientId, clientSecret, signingSecret}. Never echoed.', example: 'connector-apps/zendesk', type: String, nullable: true })
  @Column({ type: 'text', nullable: true })
  credentialsVaultPath!: string | null;

  @ApiPropertyOptional({ description: 'OAuth callback URL for this deployment.', example: 'http://localhost:3000/connectors/zendesk/oauth/callback', type: String, nullable: true })
  @Column({ type: 'text', nullable: true })
  redirectUri!: string | null;

  @ApiPropertyOptional({ description: 'Vendor-specific non-secret extras (e.g. base-URL override). No schema until a vendor needs one.', type: Object, nullable: true })
  @Column({ type: 'jsonb', nullable: true })
  config!: Record<string, unknown> | null;

  @ApiProperty({ description: 'Disabled row = vendor treated as UNCONFIGURED (env fallback intentionally skipped).', type: Boolean })
  @Column({ type: 'boolean', nullable: false, default: true })
  enabled!: boolean;

  @ApiPropertyOptional({ description: 'User who last updated this row.', type: String, format: 'uuid', nullable: true })
  @Column({ type: 'uuid', nullable: true })
  updatedByUserId!: string | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
