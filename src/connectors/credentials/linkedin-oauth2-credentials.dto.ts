import { IsOptional, IsString, Length, Matches } from 'class-validator';

/**
 * LinkedIn OAuth2 credential — three-field Vault shape (personId + accessToken +
 * optional refreshToken). personId is the LinkedIn member identifier discovered
 * via `GET https://api.linkedin.com/v2/userinfo` immediately after the token
 * exchange. The `sub` field from the OIDC userinfo response IS the member URN
 * (e.g. `urn:li:person:abc123`); the `urn:li:person:` prefix is stripped to
 * store the bare personId. The full URN is reconstructed at runtime as
 * `urn:li:person:${personId}` for API calls that require it.
 *
 * Access token lifetime: ~60 days for standard sign-in OAuth2. Standard
 * sign-in OAuth2 does NOT issue refresh tokens; Marketing Developer Platform
 * (MDP) partners may receive them. refreshToken is therefore optional.
 *
 * Resolved envelope:
 * `{ authType: 'LINKEDIN_OAUTH2', creds: { personId, accessToken, refreshToken? } }`.
 */
export class LinkedinOAuth2CredentialsDTO {
  @IsString()
  @Matches(/^[A-Za-z0-9_-]{4,50}$/, { message: 'personId must be a LinkedIn member id' })
  personId: string;

  @IsString()
  @Length(20, 4096)
  accessToken: string;

  // Refresh token is optional — LinkedIn standard sign-in OAuth2 does NOT issue
  // refresh tokens. Marketing Developer Platform partners receive them.
  @IsOptional()
  @IsString()
  @Length(20, 4096)
  refreshToken?: string;
}
