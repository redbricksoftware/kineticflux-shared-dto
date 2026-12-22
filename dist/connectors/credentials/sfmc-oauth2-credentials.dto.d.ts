/**
 * Credentials supplied by the user in the Salesforce Marketing Cloud (SFMC)
 * connector modal.
 *
 * SFMC uses server-to-server OAuth2 (client_credentials grant) — there is NO
 * browser-based authorization-code flow. The user pastes three values:
 *   - subdomain    — TSSD (Tenant-Specific Subdomain), e.g. `mc0123456789`.
 *                    Determines the per-tenant auth endpoint and is validated
 *                    upfront against `SFMC_SUBDOMAIN_PATTERN` to prevent SSRF via
 *                    arbitrary host injection.
 *   - clientId     — Installed-package client ID (non-secret, displayed in modal).
 *   - clientSecret — Installed-package client secret (sensitive; stored in Vault).
 *
 * NOTE: `accessToken` and `restInstanceUrl` are intentionally absent from this
 * DTO. On every token exchange the SFMC auth endpoint returns a `rest_instance_url`
 * that MUST be used for subsequent REST API calls — it is per-tenant and may differ
 * from the subdomain-derived URL. Both are minted/discovered JIT at test time and at
 * every flow run — they are never persisted in Vault.
 *
 * Vault stores only: `{ clientSecret }`.
 * Instance metadata stores: `{ subdomain, clientId }`.
 *
 * Auth endpoint:
 *   `POST https://{subdomain}.auth.marketingcloudapis.com/v2/token`
 *   Body: `grant_type=client_credentials&client_id={clientId}&client_secret={clientSecret}`
 *
 * Token response fields used:
 *   - `access_token`      — Bearer token for API calls
 *   - `rest_instance_url` — Tenant REST API base URL (drives all component calls)
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'SFMC_OAUTH2', creds: { subdomain, clientId, clientSecret, accessToken, restInstanceUrl } }`.
 *
 * Docs: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/access-token-s2s.html
 */
export declare class SfmcOAuth2CredentialsDTO {
    subdomain: string;
    clientId: string;
    clientSecret: string;
}
