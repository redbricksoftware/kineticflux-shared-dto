import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * RFC-7230 token char set, used for HTTP header names.
 * Disallows spaces, colons, and control chars; permits alphanumerics plus
 * the punctuation set HTTP allows in a field-name.
 */
const HEADER_NAME_PATTERN = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;

/**
 * Credentials for a generic_http ConnectorInstance with authType=API_KEY.
 * Header name is non-sensitive (e.g. 'X-API-Key') so svc persists it to
 * ConnectorInstance.metadata; only `value` goes to Vault.
 *
 * Resolved at runtime into { vendor: 'generic_http', authType: 'API_KEY', creds: { headerName, value } }.
 *
 * Spec: docs/superpowers/specs/2026-05-17-connectors-phase-4-http-request-design.md §2.4
 */
export class GenericHttpApiKeyCredentialsDTO {
  @ApiProperty({
    description: 'HTTP header name carrying the API key, e.g. "X-API-Key" or "Authorization".',
    example: 'X-API-Key',
  })
  @IsString()
  @Length(1, 256)
  @Matches(HEADER_NAME_PATTERN, {
    message: 'headerName must be a valid HTTP header field-name (RFC 7230 token).',
  })
  headerName!: string;

  @ApiProperty({
    description: 'API key value sent verbatim as the header value.',
    example: 'sk_live_abc123...',
  })
  @IsString()
  @Length(1, 8192)
  value!: string;
}
