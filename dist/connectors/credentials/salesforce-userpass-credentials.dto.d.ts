/**
 * Credentials for a Salesforce ConnectorInstance (authType=SALESFORCE_USERPASS).
 * Classic SOAP login flow: loginUrl + username + password + securityToken.
 * loginUrl is non-sensitive (test/prod selector); the other 3 fields are
 * sensitive and live in Vault. Per-org migration to OAuth2 is future work.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 6.
 */
export declare class SalesforceUserpassCredentialsDTO {
    loginUrl: string;
    username: string;
    password: string;
    securityToken: string;
}
