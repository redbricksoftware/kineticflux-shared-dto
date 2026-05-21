export declare enum ConnectorAuthTypeENUM {
    OAUTH2 = "OAUTH2",
    API_KEY = "API_KEY",
    BASIC = "BASIC",
    MTLS_OAUTH2 = "MTLS_OAUTH2",
    NONE = "NONE",
    SFTP = "SFTP",
    S3_ACCESS_KEY = "S3_ACCESS_KEY",
    BOT_TOKEN = "BOT_TOKEN",
    BEARER = "BEARER",
    OAUTH2_CLIENT_CREDENTIALS = "OAUTH2_CLIENT_CREDENTIALS",
    AZURE_BLOB_KEY = "AZURE_BLOB_KEY",
    SALESFORCE_USERPASS = "SALESFORCE_USERPASS",
    GOOGLE_OAUTH2 = "GOOGLE_OAUTH2",
    /**
     * Ollama "connection" — the credential is a single non-secret baseUrl
     * stored in ConnectorInstance.metadata. Unlike every other authType,
     * OLLAMA_CONNECTION instances carry secretRefId=null (no Vault payload).
     * The runner-side resolver returns `{ authType: 'OLLAMA_CONNECTION',
     * creds: { baseUrl } }`. SSRF protection on the baseUrl is enforced at
     * the svc test-credential boundary, not at resolve time.
     */
    OLLAMA_CONNECTION = "OLLAMA_CONNECTION"
}
