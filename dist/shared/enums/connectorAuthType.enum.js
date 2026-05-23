"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectorAuthTypeENUM = void 0;
var ConnectorAuthTypeENUM;
(function (ConnectorAuthTypeENUM) {
    ConnectorAuthTypeENUM["OAUTH2"] = "OAUTH2";
    ConnectorAuthTypeENUM["API_KEY"] = "API_KEY";
    ConnectorAuthTypeENUM["BASIC"] = "BASIC";
    ConnectorAuthTypeENUM["MTLS_OAUTH2"] = "MTLS_OAUTH2";
    ConnectorAuthTypeENUM["NONE"] = "NONE";
    ConnectorAuthTypeENUM["SFTP"] = "SFTP";
    ConnectorAuthTypeENUM["S3_ACCESS_KEY"] = "S3_ACCESS_KEY";
    ConnectorAuthTypeENUM["BOT_TOKEN"] = "BOT_TOKEN";
    ConnectorAuthTypeENUM["BEARER"] = "BEARER";
    ConnectorAuthTypeENUM["OAUTH2_CLIENT_CREDENTIALS"] = "OAUTH2_CLIENT_CREDENTIALS";
    ConnectorAuthTypeENUM["AZURE_BLOB_KEY"] = "AZURE_BLOB_KEY";
    ConnectorAuthTypeENUM["SALESFORCE_USERPASS"] = "SALESFORCE_USERPASS";
    ConnectorAuthTypeENUM["GOOGLE_OAUTH2"] = "GOOGLE_OAUTH2";
    /**
     * Ollama "connection" — the credential is a single non-secret baseUrl
     * stored in ConnectorInstance.metadata. Unlike every other authType,
     * OLLAMA_CONNECTION instances carry secretRefId=null (no Vault payload).
     * The runner-side resolver returns `{ authType: 'OLLAMA_CONNECTION',
     * creds: { baseUrl } }`. SSRF protection on the baseUrl is enforced at
     * the svc test-credential boundary, not at resolve time.
     */
    ConnectorAuthTypeENUM["OLLAMA_CONNECTION"] = "OLLAMA_CONNECTION";
    /**
     * Twilio account credential — public Account SID (metadata) plus secret
     * Auth Token (Vault). Resolved envelope:
     * `{ authType: 'TWILIO', creds: { accountSid, authToken } }`. The
     * sms-send Twilio client Base64-encodes the pair for HTTP Basic at call
     * time.
     */
    ConnectorAuthTypeENUM["TWILIO"] = "TWILIO";
    /**
     * AWS SNS credential — public access key ID (metadata) plus secret access
     * key (Vault) plus region (metadata). Distinct from S3_ACCESS_KEY because
     * S3's envelope requires `bucket`, which has no meaning for SNS.
     * Resolved envelope:
     * `{ authType: 'AWS_SNS', creds: { accessKeyId, secretAccessKey, region } }`.
     */
    ConnectorAuthTypeENUM["AWS_SNS"] = "AWS_SNS";
    /**
     * Discord channel-webhook credential — the URL contains the channel-scoped
     * token, so the entire URL lives in Vault as a single secret. Resolved
     * envelope: `{ authType: 'DISCORD_WEBHOOK', creds: { webhookUrl } }`. The
     * discord-message component POSTs to the URL directly with no header
     * authentication.
     */
    ConnectorAuthTypeENUM["DISCORD_WEBHOOK"] = "DISCORD_WEBHOOK";
    /**
     * SendGrid API-key credential — single-field shape (apiKey), authenticated
     * via Bearer against api.sendgrid.com. Distinct envelope arm from the
     * generic API_KEY so future extensions (sender-domain identifier, separate
     * inbound webhook key, etc.) can land without touching unrelated API_KEY
     * consumers. Resolved envelope:
     * `{ authType: 'SENDGRID_API_KEY', creds: { apiKey } }`.
     */
    ConnectorAuthTypeENUM["SENDGRID_API_KEY"] = "SENDGRID_API_KEY";
    /**
     * SMTP credential — five-field shape (host, port, secure, username,
     * password). host/port/secure/username are metadata; password is Vault.
     * Resolved envelope:
     * `{ authType: 'SMTP', creds: { host, port, secure, username, password } }`.
     * The smtp-send-email component passes these straight into
     * nodemailer.createTransport.
     */
    ConnectorAuthTypeENUM["SMTP"] = "SMTP";
    /**
     * Postgres credential — six-field shape (host, port, database, username,
     * password, ssl). host/port/database/username/ssl are metadata; password is
     * Vault. Resolved envelope:
     * `{ authType: 'POSTGRES_USERPASS', creds: { host, port, database, username,
     *   password, ssl } }`. Consumed by database-query, vector-search pgvector,
     * and rag pgvector vector-store components which instantiate `pg.Client` per
     * their per-component wrapper. Distinct arm from MYSQL_USERPASS / generic
     * USERPASS so the runner dispatcher picks the right driver.
     */
    ConnectorAuthTypeENUM["POSTGRES_USERPASS"] = "POSTGRES_USERPASS";
    /**
     * MySQL credential — six-field shape (host, port, database, username,
     * password, ssl). Field shape is byte-identical to POSTGRES_USERPASS but the
     * envelope arm is distinct so the runner dispatcher loads `mysql2` rather
     * than `pg`. host/port/database/username/ssl are metadata; password is
     * Vault. Resolved envelope:
     * `{ authType: 'MYSQL_USERPASS', creds: { host, port, database, username,
     *   password, ssl } }`.
     */
    ConnectorAuthTypeENUM["MYSQL_USERPASS"] = "MYSQL_USERPASS";
    /**
     * SQL Server credential — six-field shape (server, port, database, username,
     * password, encrypt). Field naming follows mssql idiom (`server` rather than
     * `host`) and the encrypt toggle replaces the ssl mode select (mssql's TLS
     * model is a boolean on the driver's options bag). server/port/database/
     * username/encrypt are metadata; password is Vault. Resolved envelope:
     * `{ authType: 'MSSQL_USERPASS', creds: { server, port, database, username,
     *   password, encrypt } }`. Consumed by database-query which instantiates
     * `mssql.ConnectionPool` per its per-component wrapper.
     */
    ConnectorAuthTypeENUM["MSSQL_USERPASS"] = "MSSQL_USERPASS";
    /**
     * Zendesk API-token credential — three-field shape (subdomain, email,
     * apiToken). subdomain and email are metadata; apiToken is Vault.
     * Resolved envelope:
     * `{ authType: 'ZENDESK_API_TOKEN', creds: { subdomain, email, apiToken } }`.
     * The runner-side client authenticates via HTTP Basic with
     * `{email}/token:{apiToken}` against `https://{subdomain}.zendesk.com/api/v2`.
     */
    ConnectorAuthTypeENUM["ZENDESK_API_TOKEN"] = "ZENDESK_API_TOKEN";
    /**
     * Zendesk OAuth2 credential — three-field shape (subdomain, accessToken,
     * refreshToken). subdomain is metadata; accessToken and refreshToken are
     * Vault. Resolved envelope:
     * `{ authType: 'ZENDESK_OAUTH2', creds: { subdomain, accessToken, refreshToken } }`.
     * The runner-side client sends `Authorization: Bearer {accessToken}` against
     * `https://{subdomain}.zendesk.com/api/v2`; token refresh uses
     * refreshToken against the Zendesk OAuth2 token endpoint.
     */
    ConnectorAuthTypeENUM["ZENDESK_OAUTH2"] = "ZENDESK_OAUTH2";
})(ConnectorAuthTypeENUM || (exports.ConnectorAuthTypeENUM = ConnectorAuthTypeENUM = {}));
