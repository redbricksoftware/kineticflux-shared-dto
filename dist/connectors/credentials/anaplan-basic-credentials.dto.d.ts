/**
 * Credentials supplied by the user in the Anaplan connector modal.
 *
 * Anaplan uses Basic authentication: the user provides a username (email) and
 * password. svc mints a short-lived AnaplanAuthToken by calling
 * `POST https://auth.anaplan.com/token/authenticate` with header
 * `Authorization: Basic base64(username:password)`. Only the minted token is
 * handed to the runner — the password NEVER leaves svc.
 *
 * Fixed authentication endpoint: https://auth.anaplan.com/token/authenticate
 * Fixed API base: https://api.anaplan.com/2/0
 * No per-tenant subdomain — NO SSRF guard needed.
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. The Anaplan
 * AnaplanAuthToken is minted JIT at test time and at every flow run — it is
 * never persisted in Vault.
 *
 * Vault stores: `{ password }`.
 * Instance metadata stores: `{ username }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'ANAPLAN_BASIC', creds: { username, accessToken } }`
 * where `accessToken` is the minted AnaplanAuthToken tokenValue string.
 * Runner sends: `Authorization: AnaplanAuthToken {accessToken}`.
 *
 * Docs: https://anaplan.docs.apiary.io/
 */
export declare class AnaplanBasicCredentialsDTO {
    username: string;
    password: string;
}
