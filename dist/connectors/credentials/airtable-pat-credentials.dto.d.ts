/**
 * Credentials for an Airtable ConnectorInstance (authType=AIRTABLE_PAT).
 * Stored encrypted in ConnectorInstance.credsJson by the existing svc machinery;
 * resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'AIRTABLE_PAT', creds: { token } }.
 *
 * The token is generated from airtable.com/create/tokens and takes the form
 * `pat*`. The entire payload lives in Vault — there are no non-secret fields
 * that need to live in instance.metadata for this authType.
 */
export declare class AirtablePatCredentialsDTO {
    token: string;
}
