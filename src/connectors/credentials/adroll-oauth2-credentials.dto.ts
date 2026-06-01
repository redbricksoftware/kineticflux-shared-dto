import { IsString, Length } from 'class-validator';

/**
 * AdRoll (NextRoll) OAuth2 authorization-code credential.
 *
 * Users grant access via the browser OAuth flow. After the handshake, the
 * service discovers the user's organization and advertisable EIDs via
 * `GET https://api.nextroll.com/api/v1/organization/get_advertisables?apikey={clientId}`.
 *
 * Key facts:
 *   - Authorize URL: https://services.adroll.com/auth/authorize
 *   - Token URL:     https://services.adroll.com/auth/token
 *   - Scope: "all" (NextRoll currently supports a single scope granting all access)
 *   - Access tokens expire after ~24 hours.
 *   - Refresh tokens are long-lived (1 year) and rotate on each refresh.
 *   - EVERY API call requires both `Authorization: Bearer {accessToken}` AND
 *     an `?apikey={clientId}` query parameter (client ID, not client secret).
 *   - Post-exchange discovery: call GET /api/v1/organization/get_advertisables
 *     to obtain the advertisable EIDs. Persist the primary advertisable EID to
 *     instance.metadata as `advertisableEid`.
 *
 * Field storage split:
 *   - Vault (secret): `{ accessToken, refreshToken }`
 *   - instance.metadata (non-secret): `{ advertisableEid, grantedScope? }`
 *
 * The `clientId` and `clientSecret` are platform-level env vars
 * (`ADROLL_CLIENT_ID`, `ADROLL_CLIENT_SECRET`). They are NOT per-instance
 * credentials — the OAuth app is shared across all KineticFlux organizations.
 *
 * Resolved envelope:
 * `{ authType: 'ADROLL_OAUTH2', creds: { advertisableEid, accessToken, refreshToken } }`.
 *
 * The runner also reads `ADROLL_CLIENT_ID` from env to include as the
 * `apikey` query parameter on every API call (NextRoll requirement).
 */
export class AdrollOAuth2CredentialsDTO {
  @IsString()
  @Length(20, 4096)
  accessToken: string;

  @IsString()
  @Length(20, 4096)
  refreshToken: string;
}
