/**
 * Credentials for an Azure Cosmos DB ConnectorInstance (authType=AZURE_COSMOS_KEY).
 *
 * `endpoint` is non-sensitive (the account URL) — stored on instance.metadata.
 * `key` is the account primary master key — stored in Vault.
 *
 * Resolved envelope:
 * `{ authType: 'AZURE_COSMOS_KEY', creds: { endpoint, key } }`.
 *
 * The `@azure/cosmos` SDK signs every outbound request locally using the
 * master key (HMAC-SHA256). No JIT token mint; no browser OAuth flow.
 *
 * Endpoint must start with `https://` and end with `.documents.azure.com`
 * (or `.documents.azure.com:443/`). This is enforced here AND in the runner's
 * `makeCosmosClient` factory as an SSRF guard.
 *
 * Key is a long base64 string (~88 chars). Basic charset validation here; the
 * runner's credential probe does the live cryptographic check.
 */
export declare class AzureCosmosKeyCredentialsDTO {
    endpoint: string;
    key: string;
}
