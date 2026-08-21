import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsObject, IsOptional, IsString, IsUrl, Length } from 'class-validator';

/** Read-side DTO for one connector OAuth app row. Never carries clientSecret/signingSecret. */
export class ConnectorOauthAppViewDTO {
  @ApiProperty({ description: "Vendor slug ('zendesk', 'monday').", example: 'zendesk', type: String })
  vendor!: string;

  @ApiPropertyOptional({ description: 'OAuth client id. Not a secret; safe to display.', example: '1234567890.abcdef', type: String, nullable: true })
  clientId!: string | null;

  @ApiPropertyOptional({ description: 'OAuth callback URL for this deployment.', example: 'http://localhost:3000/connectors/zendesk/oauth/callback', type: String, nullable: true })
  redirectUri!: string | null;

  @ApiPropertyOptional({ description: 'Vendor-specific non-secret extras (e.g. base-URL override).', type: Object, nullable: true })
  config!: Record<string, unknown> | null;

  @ApiProperty({ description: 'Disabled row = vendor treated as UNCONFIGURED (env fallback intentionally skipped).', type: Boolean })
  enabled!: boolean;

  @ApiProperty({ description: 'True when a client secret is configured in Vault. The secret itself is never returned.', type: Boolean })
  hasClientSecret!: boolean;

  @ApiProperty({ description: 'True when a webhook signing secret is configured in Vault. The secret itself is never returned.', type: Boolean })
  hasSigningSecret!: boolean;

  @ApiPropertyOptional({ description: 'When this row was last updated.', type: String, format: 'date-time', nullable: true })
  updatedAt!: Date | null;

  @ApiPropertyOptional({ description: 'User who last updated this row.', type: String, format: 'uuid', nullable: true })
  updatedByUserId!: string | null;
}

/** Write-side DTO for creating/updating a connector OAuth app. All fields optional (PATCH semantics). */
export class UpsertConnectorOauthAppDTO {
  @ApiPropertyOptional({ description: 'OAuth client id.', example: '1234567890.abcdef', type: String, minLength: 1, maxLength: 512 })
  @IsOptional()
  @IsString()
  @Length(1, 512)
  clientId?: string;

  @ApiPropertyOptional({ description: 'Plaintext OAuth client secret. Sent only when rotating; stored in Vault, never echoed back.', example: '<client-secret-placeholder>', type: String, minLength: 1, maxLength: 512 })
  @IsOptional()
  @IsString()
  @Length(1, 512)
  clientSecret?: string;

  @ApiPropertyOptional({ description: 'Plaintext webhook signing secret. Sent only when rotating; stored in Vault, never echoed back.', example: '<signing-secret-placeholder>', type: String, minLength: 1, maxLength: 512 })
  @IsOptional()
  @IsString()
  @Length(1, 512)
  signingSecret?: string;

  @ApiPropertyOptional({ description: 'OAuth callback URL for this deployment.', example: 'http://localhost:3000/connectors/zendesk/oauth/callback', type: String })
  @IsOptional()
  @IsString()
  // require_tld:false so `http://localhost:3000/...` saves in dev.
  @IsUrl({ require_tld: false, protocols: ['http', 'https'] })
  redirectUri?: string;

  @ApiPropertyOptional({ description: 'Vendor-specific non-secret extras (e.g. base-URL override).', type: 'object', additionalProperties: true })
  @IsOptional()
  @IsObject()
  config?: Record<string, unknown>;

  @ApiPropertyOptional({ description: 'Disabled row = vendor treated as UNCONFIGURED (env fallback intentionally skipped).', type: Boolean })
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;
}
