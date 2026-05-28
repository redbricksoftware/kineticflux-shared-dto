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
export declare class QuickbooksOAuth2CredentialsDTO {
    realmId: string;
    accessToken: string;
    refreshToken: string;
}
