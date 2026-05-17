/**
 * Credentials for an Azure Blob Storage ConnectorInstance (authType=AZURE_BLOB_KEY).
 * `accountName` is non-sensitive (visible in URLs); `accountKey` is the shared
 * key from the Storage Account → Access Keys blade. svc stores accountName in
 * metadata and accountKey in Vault — see splitCredsJson(AZURE_BLOB_KEY).
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 6.
 */
export declare class AzureBlobCredentialsDTO {
    accountName: string;
    accountKey: string;
}
