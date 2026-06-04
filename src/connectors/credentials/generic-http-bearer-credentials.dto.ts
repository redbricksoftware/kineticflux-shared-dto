import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials for a generic_http ConnectorInstance with authType=BEARER.
 * Stored encrypted in the linked Vault SecretRef; resolved at runtime by
 * ctx.connectorInstanceResolver into { vendor: 'generic_http', authType: 'BEARER', creds: { token } }.
 *
 * Spec: docs/superpowers/specs/2026-05-17-connectors-phase-4-http-request-design.md §2.4
 */
export class GenericHttpBearerCredentialsDTO {
  @ApiProperty({
    description: 'Bearer token sent as `Authorization: Bearer <token>` on every request.',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  @IsString()
  @Length(1, 8192)
  token!: string;
}
