/**
 * Credentials for a generic_http ConnectorInstance with authType=API_KEY.
 * Header name is non-sensitive (e.g. 'X-API-Key') so svc persists it to
 * ConnectorInstance.metadata; only `value` goes to Vault.
 *
 * Resolved at runtime into { vendor: 'generic_http', authType: 'API_KEY', creds: { headerName, value } }.
 *
 * Spec: docs/superpowers/specs/2026-05-17-connectors-phase-4-http-request-design.md §2.4
 */
export declare class GenericHttpApiKeyCredentialsDTO {
    headerName: string;
    value: string;
}
