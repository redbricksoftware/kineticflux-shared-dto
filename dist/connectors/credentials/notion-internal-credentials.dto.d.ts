/**
 * Credentials for a Notion ConnectorInstance (authType=NOTION_INTERNAL).
 *
 * The internal integration token is stored entirely in Vault — there is no
 * metadata split needed because the only non-secret context is the token
 * prefix, which is implicit in the token string itself. Resolved at runtime
 * by ctx.connectorInstanceResolver into
 * { authType: 'NOTION_INTERNAL', creds: { token } }.
 *
 * Token format: `secret_` prefix (classic integrations) or `ntn_` prefix
 * (new integrations introduced 2023). Both are accepted.
 */
export declare class NotionInternalCredentialsDTO {
    token: string;
}
