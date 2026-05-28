/**
 * Xero OAuth2 credential — three-field Vault shape (tenantId + accessToken +
 * refreshToken). tenantId is the Xero organisation identifier discovered via
 * `GET https://api.xero.com/connections` immediately after the token exchange.
 * It must be sent on every API call as the `Xero-tenant-id` header (the API
 * base is `https://api.xero.com/api.xro/2.0/`). Access tokens are short-lived
 * (~30 min); refresh tokens are long-lived (~60d) and rotate on each refresh.
 *
 * Resolved envelope:
 * `{ authType: 'XERO_OAUTH2', creds: { tenantId, accessToken, refreshToken } }`.
 */
export declare class XeroOAuth2CredentialsDTO {
    tenantId: string;
    accessToken: string;
    refreshToken: string;
}
