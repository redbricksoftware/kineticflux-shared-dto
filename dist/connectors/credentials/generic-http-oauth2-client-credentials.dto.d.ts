/**
 * Credentials for a generic_http ConnectorInstance with authType=OAUTH2_CLIENT_CREDENTIALS.
 * Two-legged machine-to-machine OAuth2 client_credentials grant.
 *
 * svc persists clientId + clientSecret to Vault; tokenUrl + scopes go to
 * ConnectorInstance.metadata for display (tokenUrl is not sensitive but the
 * shape mirrors ADP's metadata placement for tokenUrl).
 *
 * Resolved at runtime into { vendor: 'generic_http', authType: 'OAUTH2_CLIENT_CREDENTIALS',
 * creds: { clientId, clientSecret, tokenUrl, scopes? } }.
 *
 * Spec: docs/superpowers/specs/2026-05-17-connectors-phase-4-http-request-design.md §2.4
 */
export declare class GenericHttpOAuth2ClientCredentialsCredentialsDTO {
    clientId: string;
    clientSecret: string;
    tokenUrl: string;
    scopes?: string;
}
