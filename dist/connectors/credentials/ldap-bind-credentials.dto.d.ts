/**
 * Credentials for an LDAP ConnectorInstance (authType=LDAP_BIND).
 *
 * Three-field shape: url (metadata) + bindDN (metadata) + bindPassword (Vault).
 * The runner constructs an `ldapts` Client against the url, performs a simple
 * bind with bindDN + bindPassword, runs the action, and always unbinds in
 * a finally block.
 *
 * NOTE: The cloud runner targets PUBLICLY-REACHABLE LDAPS endpoints
 * (e.g. JumpCloud `ldaps://ldap.jumpcloud.com:636`).  Private-network
 * corporate LDAP via the on-prem agent runner is future work — the SSRF
 * guard correctly blocks private hosts for cloud instances.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - url          → metadata (text-typed, non-secret — the endpoint URL)
 *   - bindDN       → metadata (text-typed, non-secret — the bind distinguished name)
 *   - bindPassword → Vault (password-typed, secret)
 *
 * Resolved envelope:
 * `{ authType: 'LDAP_BIND', creds: { url: string, bindDN: string, bindPassword: string } }`.
 *
 * The bindPassword MUST NOT appear in any log or error message.
 * The runner performs the bind itself — svc never calls the LDAP server.
 */
export declare class LdapBindCredentialsDTO {
    url: string;
    bindDN: string;
    bindPassword: string;
}
