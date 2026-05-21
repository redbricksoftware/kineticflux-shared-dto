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
})(ConnectorAuthTypeENUM || (exports.ConnectorAuthTypeENUM = ConnectorAuthTypeENUM = {}));
