/**
 * Credentials supplied by the user in the Paylocity connector modal.
 *
 * Paylocity Web Link API uses server-to-server OAuth2 (client_credentials grant) with a
 * FIXED token endpoint — there is NO browser-based authorization-code flow and NO
 * per-customer subdomain. The user pastes three values:
 *   - companyId    — Paylocity company identifier assigned at onboarding (e.g. "12345" or
 *                    an alphanumeric code). Determines the `{companyId}` path parameter on
 *                    every API call. Non-secret, stored on instance.metadata.
 *   - clientId     — OAuth2 client ID for the Paylocity Web Link API application.
 *                    Non-secret, stored on instance.metadata.
 *   - clientSecret — OAuth2 client secret for the application (sensitive; stored in Vault).
 *
 * Token endpoint (HTTP Basic with clientId:clientSecret):
 *   `POST https://api.paylocity.com/IdentityServer/connect/token`
 *   Body: `grant_type=client_credentials&scope=WebLinkAPI`
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. Tokens are minted JIT at
 * test time and at every flow run — they are never persisted in Vault.
 *
 * Vault stores only: `{ clientSecret }`.
 * Instance metadata stores: `{ companyId, clientId }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'PAYLOCITY_OAUTH2', creds: { companyId, clientId, clientSecret, accessToken } }`.
 *
 * API base: `https://api.paylocity.com/api/v2/`
 * Docs: https://developer.paylocity.com/integrations/reference/
 */
export declare class PaylocityOAuth2CredentialsDTO {
    companyId: string;
    clientId: string;
    clientSecret: string;
}
