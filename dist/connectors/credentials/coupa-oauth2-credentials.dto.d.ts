/**
 * Credentials supplied by the user in the Coupa connector modal.
 *
 * Coupa uses server-to-server OAuth2 (client_credentials grant) with a
 * per-tenant instance subdomain that drives BOTH the token endpoint and the
 * API base URL. The user provides three values:
 *   - instanceName  — tenant subdomain (e.g. `acme` for acme.coupahost.com).
 *                     Non-secret, stored on instance.metadata.
 *   - clientId      — OAuth2 client ID for the Coupa API application.
 *                     Non-secret, stored on instance.metadata.
 *   - clientSecret  — OAuth2 client secret (sensitive; stored in Vault only).
 *
 * Token endpoint (HTTP Basic with clientId:clientSecret, form-encoded body):
 *   `POST https://{instanceName}.coupahost.com/oauth2/token`
 *   Body: `grant_type=client_credentials&scope=core.purchase_order.read core.supplier.read core.invoice.read core.user.read`
 *
 * API base: `https://{instanceName}.coupahost.com/api/`
 *
 * SSRF guard: `instanceName` MUST match `/^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$/i`
 * before being embedded in any URL. This check is enforced at BOTH the
 * class-validator DTO layer (here) AND inside the runner's `coupaInstanceUrl`
 * / `coupaTokenUrl` helpers (defense-in-depth).
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. Tokens are minted JIT at
 * test time and at every flow run — they are never persisted in Vault.
 *
 * Vault stores only: `{ clientSecret }`.
 * Instance metadata stores: `{ instanceName, clientId }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'COUPA_OAUTH2', creds: { instanceName, clientId, clientSecret, accessToken } }`.
 *
 * Docs: https://compass.coupa.com/en-us/products/product-documentation/integration-resources/integrate-with-coupa/oauth-2-0-authentication-for-the-coupa-api
 */
export declare class CoupaOAuth2CredentialsDTO {
    instanceName: string;
    clientId: string;
    clientSecret: string;
}
