/**
 * Credentials supplied by the user in the Cvent connector modal.
 *
 * Cvent uses server-to-server OAuth2 (client_credentials grant) with a
 * FIXED token endpoint — there is NO browser-based authorization-code flow and NO
 * per-customer subdomain. The user pastes two values:
 *   - clientId     — OAuth2 client ID for the Cvent API application.
 *                    Non-secret, stored on instance.metadata.
 *   - clientSecret — OAuth2 client secret for the application (sensitive; stored in Vault).
 *
 * Token endpoint (HTTP Basic with clientId:clientSecret):
 *   `POST https://api-platform.cvent.com/ea/oauth2/token`
 *   Body: `grant_type=client_credentials&scope=read_event_basic read_attendee_basic`
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. Tokens are minted JIT at
 * test time and at every flow run — they are never persisted in Vault.
 *
 * Vault stores only: `{ clientSecret }`.
 * Instance metadata stores: `{ clientId }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'CVENT_OAUTH2', creds: { clientId, clientSecret, accessToken } }`.
 *
 * API base: `https://api-platform.cvent.com/ea/`
 * Docs: https://developers.cvent.com/
 */
export declare class CventOAuth2CredentialsDTO {
    clientId: string;
    clientSecret: string;
}
