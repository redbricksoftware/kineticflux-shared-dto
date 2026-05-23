/**
 * Credentials for a Zendesk ConnectorInstance (authType=ZENDESK_API_TOKEN).
 * Stored encrypted in ConnectorInstance.credsJson by the existing svc
 * machinery; resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'ZENDESK_API_TOKEN', creds: { subdomain, email, apiToken } }.
 *
 * subdomain + email are non-secret in principle but live in the Vault payload
 * alongside apiToken so the entire envelope rotates atomically when an admin
 * re-issues the token (which Zendesk does on a per-token basis — there is no
 * stable "credential id" to track separately).
 */
export declare class ZendeskApiTokenCredentialsDTO {
    subdomain: string;
    email: string;
    apiToken: string;
}
