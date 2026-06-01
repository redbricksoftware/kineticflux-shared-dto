/**
 * Credentials supplied by the user in the Domo connector modal.
 *
 * Domo uses server-to-server OAuth2 (client_credentials grant) with a
 * FIXED token endpoint — there is NO browser-based authorization-code flow and NO
 * per-customer subdomain. The user pastes two values:
 *   - clientId     — OAuth2 client ID for the Domo API application.
 *                    Non-secret, stored on instance.metadata.
 *   - clientSecret — OAuth2 client secret for the application (sensitive; stored in Vault).
 *
 * Token endpoint (HTTP Basic with clientId:clientSecret):
 *   `POST https://api.domo.com/oauth/token?grant_type=client_credentials&scope=data%20user`
 *   Authorization: Basic base64(clientId:clientSecret)
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. Tokens are minted JIT at
 * test time and at every flow run — they are never persisted in Vault.
 *
 * Vault stores only: `{ clientSecret }`.
 * Instance metadata stores: `{ clientId }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'DOMO_OAUTH2', creds: { clientId, clientSecret, accessToken } }`.
 *
 * API base: `https://api.domo.com/v1/`
 * Docs: https://developer.domo.com/portal/8ba8b31a75e44-domo-apis
 */
export declare class DomoOAuth2CredentialsDTO {
    clientId: string;
    clientSecret: string;
}
