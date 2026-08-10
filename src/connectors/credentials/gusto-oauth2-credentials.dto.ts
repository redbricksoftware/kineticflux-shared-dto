import { IsIn, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Gusto OAuth2 authorization-code credential (payroll / HR).
 *
 * Users grant access via the browser OAuth flow. After the handshake svc calls
 * `GET /v1/token_info`, whose `resource.uuid` is the company the token is
 * scoped to; that value is persisted to instance.metadata as `companyUuid` and
 * is what every `/v1/companies/{company_id}/...` path is built from.
 *
 * Key facts:
 *   - Authorize URL: `{apiBase}/oauth/authorize`
 *   - Token URL:     `{apiBase}/oauth/token`
 *   - `apiBase` is `https://api.gusto.com` (production) or
 *     `https://api.gusto-demo.com` (demo), chosen from a CLOSED two-entry map
 *     by `environment` — never string-interpolated, so there is no SSRF surface.
 *   - Access tokens expire after **2 hours**.
 *   - Refresh tokens are **single-use**: redeeming one invalidates it and the
 *     response carries its replacement. svc refreshes JIT at resolve-time and
 *     MUST persist the rotated token — losing a rotation strands the connection.
 *   - Every API request carries `X-Gusto-API-Version` pinning the dated API
 *     version the components were written against.
 *
 * Field storage split:
 *   - Vault (secret):                `{ accessToken, refreshToken, accessTokenExpiresAt? }`
 *   - instance.metadata (non-secret): `{ companyUuid, environment, grantedScope? }`
 *
 * `clientId` / `clientSecret` are platform-level env vars (`GUSTO_CLIENT_ID`,
 * `GUSTO_CLIENT_SECRET`) — the OAuth app is shared across all KineticFlux
 * organizations, so they are NOT per-instance credentials and are absent here.
 *
 * Resolved envelope (runner-side — note the refresh token is NOT forwarded):
 * `{ authType: 'GUSTO_OAUTH2', creds: { companyUuid, environment, accessToken } }`.
 *
 * Docs: https://docs.gusto.com/app-integrations/docs/oauth2
 */
export class GustoOAuth2CredentialsDTO {
  @ApiProperty({
    description:
      'Gusto company UUID the access token is scoped to. Populated automatically after OAuth from GET /v1/token_info (`resource.uuid`).',
    example: 'a0a1b2c3-d4e5-4f60-8718-9a0b1c2d3e4f',
  })
  @IsString()
  @Length(4, 128)
  companyUuid!: string;

  @ApiProperty({
    description:
      'Which Gusto environment this connection targets. `production` uses api.gusto.com; `demo` uses api.gusto-demo.com. Set automatically from the deployment GUSTO_ENVIRONMENT setting at connect time.',
    enum: ['production', 'demo'],
    example: 'production',
  })
  @IsIn(['production', 'demo'])
  environment!: 'production' | 'demo';

  @ApiProperty({
    description: 'Gusto OAuth2 access token. Valid for 2 hours; refreshed by svc on every resolve.',
    example: '••••',
  })
  @IsString()
  @Length(20, 4096)
  accessToken!: string;

  @ApiProperty({
    description:
      'Gusto OAuth2 refresh token. SINGLE-USE — redeeming it returns a replacement that must be persisted. Never leaves svc.',
    example: '••••',
  })
  @IsString()
  @Length(20, 4096)
  refreshToken!: string;
}
