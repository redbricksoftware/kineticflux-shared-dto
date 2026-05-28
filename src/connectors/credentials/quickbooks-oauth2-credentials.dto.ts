import { IsString, Length, Matches } from 'class-validator';

/**
 * QuickBooks Online OAuth2 credential — three-field Vault shape (realmId +
 * accessToken + refreshToken). realmId is the Intuit company identifier returned
 * as a query param on the OAuth callback; it scopes every API call (the API
 * base is `https://quickbooks.api.intuit.com/v3/company/{realmId}/`). Access
 * tokens are short-lived (~1h); refresh tokens are long-lived (~100d) and
 * rotate on each refresh.
 *
 * Resolved envelope:
 * `{ authType: 'QUICKBOOKS_OAUTH2', creds: { realmId, accessToken, refreshToken } }`.
 */
export class QuickbooksOAuth2CredentialsDTO {
  @IsString()
  @Matches(/^[0-9]{6,20}$/, { message: 'realmId must be a numeric Intuit company id' })
  realmId: string;

  @IsString()
  @Length(20, 4096)
  accessToken: string;

  @IsString()
  @Length(20, 4096)
  refreshToken: string;
}
