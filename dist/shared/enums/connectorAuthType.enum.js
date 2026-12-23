/**
 * ADVISORY NOTICE — the per-member prose below is NOT authoritative.
 *
 * Each member is annotated with notes describing how svc and the runner treat
 * that auth type: credential materialisation, secret-vs-Vault (metadata) field
 * classification, and outbound SSRF gating. That behavior is OWNED BY OTHER
 * REPOS/MODULES and can drift ahead of these notes. Treat every per-member
 * comment as documentation that may lag the implementation — never as a
 * contract, and never as the basis for a security decision.
 *
 * Authoritative sources (verify against these, not the comments):
 *  - Credential materialisation -> svc `resolveMaterialiser(authType, vendor)`
 *    plus the per-vendor `MaterialiserEntry` maps under
 *    `svc/src/connectors/internal/credentials/` (`.../vendors/*.credentials.ts`).
 *  - Secret-vs-Vault (metadata) field classification -> the schema-driven
 *    `splitCredsByClassification` util in THIS package
 *    (`src/connectors/credential-classification.util.ts`); the vendor's
 *    credential schema, not this prose, decides which fields land in Vault vs
 *    instance metadata.
 *  - Outbound SSRF gating -> svc `CredentialSsrfGuardService`
 *    (`svc/src/connectors/services/credentialSsrfGuard.service.ts`).
 */
export var ConnectorAuthTypeENUM;
(function (ConnectorAuthTypeENUM) {
    /**
     * Legacy marker for a platform-brokered authorization-code OAuth2 install.
     * The only catalog user today is Slack, which offers it as a co-equal option
     * alongside BOT_TOKEN behind the `SLACK_CLIENT_ID` env gate (connector seed
     * `allowedAuthTypes: [BOT_TOKEN, OAUTH2]`); the install callback stores the
     * workspace access token as the SecretRef value verbatim — a bare string,
     * not the JSON object every materialiser below expects.
     *
     * NO resolved envelope: OAUTH2 is absent from svc's `SUPPORTED_AUTH_TYPES`
     * and has no materialiser entry, so
     * `GET /internal/connector-instances/:id/resolved-credentials` answers 400
     * for such an instance. Every OAuth arm that DOES reach the runner carries
     * its own member below (GOOGLE_OAUTH2, ZENDESK_OAUTH2, JIRA_OAUTH2, …) —
     * add a vendor-specific member rather than reusing this one.
     */
    ConnectorAuthTypeENUM["OAUTH2"] = "OAUTH2";
    /**
     * Generic vendor API-key arm (Stripe / HubSpot / Datadog / BambooHR /
     * ServiceNow / …) — the dispatch target whenever the vendor is not
     * `generic_http` and has no dedicated arm of its own.
     *
     * SCHEMA-DRIVEN since SVC-BUG-319: the materialiser rebuilds the vendor's
     * FULL credential set from its registered credential schema — non-secret
     * fields from instance.metadata, secret-typed fields (password/file/pem)
     * from the Vault payload, Vault winning on collision — keeps only
     * schema-declared fields, then validates (conditional) required-ness. A
     * vendor with no registered schema falls back to the legacy single
     * `parsed.apiKey` extraction.
     *
     * Resolved envelope:
     * `{ authType: 'API_KEY', creds: Record<string, unknown> }` — an
     * arbitrary-keyed record of that vendor's schema fields, forwarded verbatim
     * by the runner's pass-through resolver arm (NOT a fixed `{ apiKey }`).
     * Vendors needing a fixed typed shape register a dedicated arm (jobvite,
     * trello, copper, connectwise, contentful, sentry, splunk, yotpo, zoho-*),
     * which wins over this one. `generic_http` also uses API_KEY but resolves
     * through its own arm: `{ vendor: 'generic_http', authType: 'API_KEY',
     * creds: { headerName, value } }` (headerName from metadata, value from Vault).
     */
    ConnectorAuthTypeENUM["API_KEY"] = "API_KEY";
    /**
     * HTTP Basic auth. Reachable ONLY through the `generic_http` (BYO HTTP)
     * connector — the resolver couples BASIC to `vendor === 'generic_http'`, so
     * a named vendor wanting Basic must add its own arm rather than inherit
     * this one.
     *
     * The materialiser reads BOTH fields from the decrypted Vault payload (it
     * does not merge instance.metadata the way the SFTP / S3 arms do), even
     * though the generic_http credential schema types `username` as `text`,
     * which `splitCredsByClassification` routes to metadata at save time.
     *
     * Resolved envelope:
     * `{ vendor: 'generic_http', authType: 'BASIC', creds: { username, password } }`.
     */
    ConnectorAuthTypeENUM["BASIC"] = "BASIC";
    /**
     * ADP mutual-TLS + OAuth2 client-credentials. Vault holds the whole
     * credential set (`clientId`, `clientSecret`, `certificatePem`,
     * `privateKeyPem`, optional `tokenUrl` — see `AdpMTLSOAuth2CredentialsDTO`).
     *
     * NO resolved envelope, deliberately: MTLS_OAUTH2 is excluded from svc's
     * `SUPPORTED_AUTH_TYPES`, so the resolve-credentials endpoint answers 400 —
     * the cert / key / clientSecret must never leave svc. ADP calls instead go
     * through the mTLS egress proxy
     * (`POST /internal/connector-instances/:id/adp-request` → AdpProxyService),
     * which mints and caches the token, fixes the resource host, and returns
     * only the response body + status. (SEC-ADP, 2026-06-05.)
     */
    ConnectorAuthTypeENUM["MTLS_OAUTH2"] = "MTLS_OAUTH2";
    /**
     * No credential at all. Two vendor-coupled arms, both vault-less — the
     * instance carries `secretRefId=null` by construction and the resolver
     * short-circuits before the SecretRef lookup:
     *   - `{ vendor: 'generic_http', authType: 'NONE', creds: {} }`
     *   - `{ vendor: 'mcp', authType: 'NONE', creds: { serverUrl } }`, with
     *     `serverUrl` read from instance.metadata.
     * Both still run the egress SSRF guard over instance.metadata before
     * returning (CONNSAVE-SSRF).
     */
    ConnectorAuthTypeENUM["NONE"] = "NONE";
    /**
     * SFTP server credential. Schema-driven split: host / port / username /
     * authMode / hostKeyFingerprint are non-secret (instance.metadata);
     * password / privateKey / passphrase are secret-typed (Vault). Which of the
     * three secrets is required is decided by `authMode`
     * (`'password' | 'ssh_key' | 'ssh_key_with_passphrase'`); the materialiser
     * reads from a merged metadata+Vault view, Vault winning on collision.
     *
     * Resolved envelope:
     * `{ authType: 'SFTP', creds: { host, port?, username, hostKeyFingerprint,
     *   authMode, password?, privateKey?, passphrase? } }`.
     * `hostKeyFingerprint` is always present — `null` when the host key is unpinned.
     */
    ConnectorAuthTypeENUM["SFTP"] = "SFTP";
    /**
     * S3 (and S3-compatible: Minio, Cloudflare R2, …) access-key credential.
     * `secretAccessKey` is the ONLY Vault field; accessKeyId / region / bucket /
     * endpoint are text/url-typed and therefore live on instance.metadata (the
     * access key id is a public-side identifier). The materialiser reads from a
     * merged view, Vault winning on collision.
     *
     * Resolved envelope:
     * `{ authType: 'S3_ACCESS_KEY', creds: { accessKeyId, secretAccessKey,
     *   region, bucket, endpoint? } }`. This is the one arm whose discriminator
     * is a bare string literal rather than an enum reference in svc's
     * `ResolvedConnectorCredentialsEnvelope` — a historical artifact of the enum
     * member landing after the envelope type was written.
     */
    ConnectorAuthTypeENUM["S3_ACCESS_KEY"] = "S3_ACCESS_KEY";
    /**
     * Slack bot (`xoxb-`) token. The entire Vault payload is the token; no
     * metadata. Mirrors `SlackBotTokenCredentialsDTO`.
     *
     * Vault stores: `{ botToken }`.
     *
     * Resolved envelope: `{ authType: 'BOT_TOKEN', creds: { botToken } }`.
     */
    ConnectorAuthTypeENUM["BOT_TOKEN"] = "BOT_TOKEN";
    /**
     * Static bearer token. Two vendor-coupled arms — there is no vendor-agnostic
     * BEARER arm, so a new vendor must register its own:
     *   - `{ vendor: 'generic_http', authType: 'BEARER', creds: { token } }` —
     *     token in Vault, no metadata.
     *   - `{ vendor: 'mcp', authType: 'BEARER', creds: { serverUrl, token } }` —
     *     token in Vault, `serverUrl` on instance.metadata.
     */
    ConnectorAuthTypeENUM["BEARER"] = "BEARER";
    /**
     * OAuth2 client-credentials grant against a user-supplied token endpoint.
     * Reachable only through `generic_http`. The materialiser reads clientId +
     * clientSecret from the Vault payload and tokenUrl + optional scopes from
     * instance.metadata (`clientId` carries the same text-typed-but-read-from-
     * Vault asymmetry noted on BASIC's `username`).
     *
     * svc mints the token JIT at resolve time (`GenericHttpTokenService`) and
     * forwards ONLY the short-lived token — clientId / clientSecret / tokenUrl /
     * scopes never cross the runner boundary.
     *
     * Resolved envelope:
     * `{ vendor: 'generic_http', authType: 'OAUTH2_CLIENT_CREDENTIALS',
     *   creds: { accessToken } }`.
     */
    ConnectorAuthTypeENUM["OAUTH2_CLIENT_CREDENTIALS"] = "OAUTH2_CLIENT_CREDENTIALS";
    /**
     * Azure Blob Storage shared-key credential. `accountName` is non-secret
     * (instance.metadata); `accountKey` is the Vault payload.
     *
     * Vault stores: `{ accountKey }`.
     * Instance metadata stores: `{ accountName }`.
     *
     * Resolved envelope:
     * `{ authType: 'AZURE_BLOB_KEY', creds: { accountName, accountKey } }`.
     */
    ConnectorAuthTypeENUM["AZURE_BLOB_KEY"] = "AZURE_BLOB_KEY";
    /**
     * Salesforce OAuth 2.0 Client Credentials flow against an External Client
     * App (successor to Connected Apps), replacing the retired SOAP login()
     * SALESFORCE_USERPASS auth (clean pre-launch cutover, 2026-07-11).
     * `myDomainUrl` + `consumerKey` are non-secret (instance.metadata);
     * `consumerSecret` lives in Vault. Resolved envelope:
     * `{ authType: 'SALESFORCE_CLIENT_CREDENTIALS', creds: { myDomainUrl, consumerKey, consumerSecret } }`.
     * Spec: docs/superpowers/specs/2026-07-11-salesforce-oauth-client-credentials-design.md
     */
    ConnectorAuthTypeENUM["SALESFORCE_CLIENT_CREDENTIALS"] = "SALESFORCE_CLIENT_CREDENTIALS";
    /**
     * Google authorization-code OAuth2, in two variants distinguished by whether
     * a per-instance `clientSecret` was stored:
     *   - Platform OAuth (no clientSecret in Vault): svc forwards the
     *     refreshToken and the runner refreshes with the deployment-wide
     *     GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET env vars →
     *     `{ authType: 'GOOGLE_OAUTH2', creds: { refreshToken, grantedScopes } }`.
     *   - BYO Google Cloud project (clientSecret in Vault): svc refreshes
     *     server-side (expiry-aware, reusing a still-valid stored token) and
     *     forwards only the short-lived accessToken plus the non-secret
     *     clientId — the user's clientSecret never crosses the boundary →
     *     `{ authType: 'GOOGLE_OAUTH2', creds: { clientId, accessToken, grantedScopes } }`.
     *
     * Vault stores: `{ refreshToken, clientSecret?, accessToken?,
     * accessTokenExpiresAt? }` — the minted accessToken + expiry are written back
     * best-effort so later resolves reuse them, and neither is forwarded on the
     * platform arm.
     * Instance metadata stores: `{ clientId?, grantedScopes, googleAccountEmail? }`.
     */
    ConnectorAuthTypeENUM["GOOGLE_OAUTH2"] = "GOOGLE_OAUTH2";
    /**
     * Ollama "connection" — the credential is a single non-secret baseUrl
     * stored in ConnectorInstance.metadata. Along with the vault-less
     * `generic_http`/`mcp` NONE arms, OLLAMA_CONNECTION instances carry
     * secretRefId=null (no Vault payload); it is the only NON-generic_http
     * authType that does. The runner-side resolver returns
     * `{ authType: 'OLLAMA_CONNECTION', creds: { baseUrl } }`.
     *
     * SSRF protection on the baseUrl is enforced at BOTH boundaries: at the svc
     * test-credential boundary (`ConnectorRegistryService.ollamaTestWithSsrfGate`)
     * and again at resolve/egress time — `resolveCredentialsEnvelope` calls
     * `guardEgress` → `CredentialSsrfGuardService` before returning the envelope
     * (CONNSAVE-SSRF, 2026-07-25). The two differ in env gating: the test-boundary
     * gate resolves DNS and blocks private targets in EVERY env, while the
     * resolve/egress gate is `isDeployedEnv()`-gated and relaxes for loopback/LAN
     * in dev/test so a locally-running Ollama stays usable.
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
    /**
     * Airtable personal access token credential — single-field shape (token).
     * The token is a `pat*` string generated from airtable.com/create/tokens.
     * The entire payload lives in Vault. Resolved envelope:
     * `{ authType: 'AIRTABLE_PAT', creds: { token } }`.
     */
    ConnectorAuthTypeENUM["AIRTABLE_PAT"] = "AIRTABLE_PAT";
    /**
     * Airtable OAuth2 credential — two-field Vault shape (accessToken +
     * refreshToken). Both tokens are produced by the OAuth2 + PKCE handshake
     * performed server-side in svc and stored encrypted via SecretRef.
     * Resolved envelope:
     * `{ authType: 'AIRTABLE_OAUTH2', creds: { accessToken, refreshToken } }`.
     * The runner-side client sends `Authorization: Bearer {accessToken}` against
     * the Airtable API; token refresh uses refreshToken against
     * `https://airtable.com/oauth2/v1/token`.
     */
    ConnectorAuthTypeENUM["AIRTABLE_OAUTH2"] = "AIRTABLE_OAUTH2";
    /**
     * AWS access-key credential for SQS/general AWS SDK usage. Distinct arm from
     * AWS_SNS and S3_ACCESS_KEY; carries a queueUrl in the envelope for SQS
     * consumers. Resolved envelope:
     * `{ authType: 'AWS_ACCESS_KEY', creds: { accessKeyId, secretAccessKey, region, queueUrl } }`.
     */
    ConnectorAuthTypeENUM["AWS_ACCESS_KEY"] = "AWS_ACCESS_KEY";
    /**
     * Databricks personal access token credential — host + PAT + HTTP path.
     * Resolved envelope:
     * `{ authType: 'DATABRICKS_PAT', creds: { host, token, httpPath } }`.
     */
    ConnectorAuthTypeENUM["DATABRICKS_PAT"] = "DATABRICKS_PAT";
    /**
     * GitHub App credential — appId + PEM private key + installationId.
     * The runner-side client uses these to generate short-lived installation
     * access tokens via JWT. Resolved envelope:
     * `{ authType: 'GITHUB_APP', creds: { appId, privateKey, installationId } }`.
     */
    ConnectorAuthTypeENUM["GITHUB_APP"] = "GITHUB_APP";
    /**
     * GitHub personal access token credential — single token field.
     * Resolved envelope:
     * `{ authType: 'GITHUB_PAT', creds: { token } }`.
     */
    ConnectorAuthTypeENUM["GITHUB_PAT"] = "GITHUB_PAT";
    /**
     * Google service account credential — projectId + full service account JSON
     * (including private_key). The JSON contains the key material; the runner
     * resolves it into a GoogleAuth client. Resolved envelope:
     * `{ authType: 'GOOGLE_SERVICE_ACCOUNT', creds: { projectId, serviceAccountJson } }`.
     */
    ConnectorAuthTypeENUM["GOOGLE_SERVICE_ACCOUNT"] = "GOOGLE_SERVICE_ACCOUNT";
    /**
     * Kafka SASL credential — broker list + SASL mechanism + username + password
     * + ssl flag + optional CA cert. Resolved envelope:
     * `{ authType: 'KAFKA_SASL', creds: { brokers, saslMechanism, username, password, ssl, caCert? } }`.
     */
    ConnectorAuthTypeENUM["KAFKA_SASL"] = "KAFKA_SASL";
    /**
     * Microsoft OAuth2 credential — tenantId + clientId + clientSecret +
     * accessToken + refreshToken + optional grantedScopes. Resolved envelope:
     * `{ authType: 'MICROSOFT_OAUTH2', creds: { tenantId, clientId, clientSecret,
     *   accessToken, refreshToken, grantedScopes? } }`.
     */
    ConnectorAuthTypeENUM["MICROSOFT_OAUTH2"] = "MICROSOFT_OAUTH2";
    /**
     * Snowflake key-pair credential — account + username + PEM private key +
     * database + warehouse + schema + optional role. Resolved envelope:
     * `{ authType: 'SNOWFLAKE_KEYPAIR', creds: { account, username, privateKey,
     *   database, warehouse, schema, role? } }`.
     */
    ConnectorAuthTypeENUM["SNOWFLAKE_KEYPAIR"] = "SNOWFLAKE_KEYPAIR";
    /**
     * Snowflake username/password credential — account + username + password +
     * database + warehouse + schema + optional role. Resolved envelope:
     * `{ authType: 'SNOWFLAKE_PASSWORD', creds: { account, username, password,
     *   database, warehouse, schema, role? } }`.
     */
    ConnectorAuthTypeENUM["SNOWFLAKE_PASSWORD"] = "SNOWFLAKE_PASSWORD";
    /**
     * Notion internal integration token — a single `token` field that starts
     * with `secret_` (classic integrations) or `ntn_` (new integrations).
     * The token is stored entirely in Vault — no metadata split needed because
     * the only non-secret context is the token prefix, which is implicit.
     * Resolved envelope:
     * `{ authType: 'NOTION_INTERNAL', creds: { token } }`.
     */
    ConnectorAuthTypeENUM["NOTION_INTERNAL"] = "NOTION_INTERNAL";
    /**
     * Notion OAuth2 credential — permanent access token issued by the Notion
     * OAuth handshake. Unlike most OAuth providers, Notion access tokens do NOT
     * expire and there is NO refresh token — the token is valid until manually
     * revoked by the user or the integration. The entire secret lives in Vault
     * as a single `accessToken` field.
     * Resolved envelope:
     * `{ authType: 'NOTION_OAUTH2', creds: { accessToken } }`.
     */
    ConnectorAuthTypeENUM["NOTION_OAUTH2"] = "NOTION_OAUTH2";
    /**
     * Jira API token credential — three-field shape (domain, email, apiToken).
     * domain and email are metadata; apiToken is Vault. Authenticated via HTTP
     * Basic with `email:apiToken` against `https://{domain}/rest/api/3/`.
     * Resolved envelope:
     * `{ authType: 'JIRA_API_TOKEN', creds: { domain, email, apiToken } }`.
     */
    ConnectorAuthTypeENUM["JIRA_API_TOKEN"] = "JIRA_API_TOKEN";
    /**
     * Jira OAuth2 (Atlassian 3LO) credential — two-field Vault shape
     * (accessToken + refreshToken). cloudId is derived from the
     * accessible-resources API post-auth and stored in metadata. Refresh
     * tokens rotate on each use (single-use with rotation). API base:
     * `https://api.atlassian.com/ex/jira/{cloudId}/rest/api/3/`.
     * Resolved envelope:
     * `{ authType: 'JIRA_OAUTH2', creds: { cloudId, accessToken, refreshToken } }`.
     */
    ConnectorAuthTypeENUM["JIRA_OAUTH2"] = "JIRA_OAUTH2";
    /**
     * Shopify custom-app access token credential — two-field shape (shop,
     * accessToken). shop is the `*.myshopify.com` domain stored in metadata;
     * accessToken is Vault. Authenticated via `X-Shopify-Access-Token` header
     * against `https://{shop}/admin/api/2024-01/`.
     * Resolved envelope:
     * `{ authType: 'SHOPIFY_ACCESS_TOKEN', creds: { shop, accessToken } }`.
     */
    ConnectorAuthTypeENUM["SHOPIFY_ACCESS_TOKEN"] = "SHOPIFY_ACCESS_TOKEN";
    /**
     * Shopify OAuth2 credential — single-field Vault shape (accessToken).
     * shop is stored in metadata (written at OAuth callback time). Shopify
     * access tokens are permanent — no refresh token, no expiry. Distinct
     * from SHOPIFY_ACCESS_TOKEN to distinguish OAuth-minted instances from
     * manual custom-app token entry.
     * Resolved envelope:
     * `{ authType: 'SHOPIFY_OAUTH2', creds: { shop, accessToken } }`.
     */
    ConnectorAuthTypeENUM["SHOPIFY_OAUTH2"] = "SHOPIFY_OAUTH2";
    /**
     * Intercom personal access token credential — single-field shape
     * (accessToken). The token is generated in the Intercom Developer Hub
     * and stored entirely in Vault. Authenticated via Bearer token against
     * `https://api.intercom.io/`.
     * Resolved envelope:
     * `{ authType: 'INTERCOM_ACCESS_TOKEN', creds: { accessToken } }`.
     */
    ConnectorAuthTypeENUM["INTERCOM_ACCESS_TOKEN"] = "INTERCOM_ACCESS_TOKEN";
    /**
     * Intercom OAuth2 credential — single-field Vault shape (accessToken).
     * Intercom access tokens are permanent — no refresh token, no expiry.
     * Token exchange uses HTTP Basic auth (client_id:client_secret). Same
     * permanent-token model as Notion.
     * Resolved envelope:
     * `{ authType: 'INTERCOM_OAUTH2', creds: { accessToken } }`.
     */
    ConnectorAuthTypeENUM["INTERCOM_OAUTH2"] = "INTERCOM_OAUTH2";
    /**
     * Linear personal API key credential — single-field shape (apiKey).
     * Generated in Linear Settings → API → Personal API keys. The key is
     * stored entirely in Vault. Authenticated via Bearer token against
     * `https://api.linear.app/graphql` (GraphQL API, single fixed base URL).
     * Resolved envelope:
     * `{ authType: 'LINEAR_API_KEY', creds: { apiKey } }`.
     */
    ConnectorAuthTypeENUM["LINEAR_API_KEY"] = "LINEAR_API_KEY";
    /**
     * Linear OAuth2 credential — two-field Vault shape (accessToken +
     * refreshToken). Access tokens expire (~10 min default); refresh tokens
     * are long-lived. Token exchange and refresh at
     * `POST https://api.linear.app/oauth/token` with client_id + client_secret
     * in the request body. GraphQL API base is the same fixed URL for all
     * tenants — no per-tenant subdomain or SSRF surface.
     * Resolved envelope:
     * `{ authType: 'LINEAR_OAUTH2', creds: { accessToken, refreshToken } }`.
     */
    ConnectorAuthTypeENUM["LINEAR_OAUTH2"] = "LINEAR_OAUTH2";
    /**
     * Redis connection credential — host + port + optional username (Redis 6+
     * ACL) + optional password + db index (0-15) + ssl flag + optional CA cert.
     * host/port/username/db/ssl are metadata; password and caCert are Vault.
     * Resolved envelope:
     * `{ authType: 'REDIS_CONNECTION', creds: { host, port, username?, password?,
     *   db, ssl, caCert? } }`.
     */
    ConnectorAuthTypeENUM["REDIS_CONNECTION"] = "REDIS_CONNECTION";
    /**
     * RabbitMQ username/password credential — host + port + username + password
     * + vhost + ssl flag + optional CA cert. host/port/username/vhost/ssl are
     * metadata; password and caCert are Vault. Follows the POSTGRES_USERPASS /
     * MYSQL_USERPASS pattern for connection-based auth. Resolved envelope:
     * `{ authType: 'RABBITMQ_USERPASS', creds: { host, port, username, password,
     *   vhost, ssl, caCert? } }`.
     */
    ConnectorAuthTypeENUM["RABBITMQ_USERPASS"] = "RABBITMQ_USERPASS";
    /**
     * QuickBooks Online OAuth2 credential — three-field Vault shape (realmId +
     * accessToken + refreshToken). realmId is the Intuit company identifier
     * returned as a query parameter on the OAuth callback; it scopes every API
     * call (the API base is `https://quickbooks.api.intuit.com/v3/company/{realmId}/`).
     * Access tokens are short-lived (~1h); refresh tokens are long-lived (~100d)
     * and rotate on each refresh.
     * Resolved envelope:
     * `{ authType: 'QUICKBOOKS_OAUTH2', creds: { realmId, accessToken, refreshToken } }`.
     */
    ConnectorAuthTypeENUM["QUICKBOOKS_OAUTH2"] = "QUICKBOOKS_OAUTH2";
    /**
     * Xero OAuth2 credential — three-field Vault shape (tenantId + accessToken +
     * refreshToken). tenantId is the Xero organisation identifier discovered via
     * `GET https://api.xero.com/connections` immediately after the token
     * exchange. It must be sent on every API call as the `Xero-tenant-id` header
     * (the API base is `https://api.xero.com/api.xro/2.0/`). Access tokens are
     * short-lived (~30 min); refresh tokens are long-lived (~60d) and rotate on
     * each refresh.
     * Resolved envelope:
     * `{ authType: 'XERO_OAUTH2', creds: { tenantId, accessToken, refreshToken } }`.
     */
    ConnectorAuthTypeENUM["XERO_OAUTH2"] = "XERO_OAUTH2";
    /**
     * Zoom OAuth2 credential — four-field shape (userId + accountId + accessToken +
     * refreshToken). userId (Zoom user UUID, ~22 chars) and accountId are
     * discovered via `GET https://api.zoom.us/v2/users/me` immediately after
     * token exchange. Both non-secret identifiers live on instance.metadata;
     * accessToken and refreshToken (OAuth2 handshake tokens) live in Vault via
     * SecretRef. Access tokens are short-lived (1 hour); refresh tokens are
     * 90-day rolling and rotate on each refresh.
     * Resolved envelope:
     * `{ authType: 'ZOOM_OAUTH2', creds: { userId, accountId, accessToken, refreshToken } }`.
     */
    ConnectorAuthTypeENUM["ZOOM_OAUTH2"] = "ZOOM_OAUTH2";
    /**
     * LinkedIn OAuth2 credential — three-field shape (personId + accessToken +
     * optional refreshToken). personId is the LinkedIn member URN identifier
     * (the `sub` value from GET /v2/userinfo, with `urn:li:person:` prefix stripped),
     * discovered immediately after token exchange. It lives on instance.metadata;
     * accessToken (and optionally refreshToken) live in Vault via SecretRef.
     * Access tokens are long-lived (~60 days) for standard sign-in OAuth2.
     * Standard sign-in OAuth2 does NOT issue refresh tokens; Marketing Developer
     * Platform partners may receive them. refreshToken is therefore optional.
     * Resolved envelope:
     * `{ authType: 'LINKEDIN_OAUTH2', creds: { personId, accessToken, refreshToken? } }`.
     */
    ConnectorAuthTypeENUM["LINKEDIN_OAUTH2"] = "LINKEDIN_OAUTH2";
    /**
     * PayPal client-credentials OAuth2 — pure server-to-server, no browser flow.
     * The user supplies clientId + clientSecret + environment (sandbox|live) in the
     * connector modal. svc validates by minting a test token at save time; the runner
     * re-mints a fresh accessToken on every flow run via HTTP Basic against the PayPal
     * OAuth2 token endpoint. The accessToken is NOT persisted — it is minted JIT during
     * credential resolution. Vault stores only clientSecret; instance.metadata stores
     * environment and clientId.
     *
     * Token endpoint:
     *   sandbox: https://api-m.sandbox.paypal.com/v1/oauth2/token
     *   live:    https://api-m.paypal.com/v1/oauth2/token
     * Grant: client_credentials (HTTP Basic: clientId:clientSecret, body: grant_type=client_credentials)
     * Token lifetime: ~9 hours (expires_in: 32400)
     *
     * Resolved envelope:
     * `{ authType: 'PAYPAL_OAUTH2', creds: { environment, clientId, clientSecret, accessToken } }`.
     */
    ConnectorAuthTypeENUM["PAYPAL_OAUTH2"] = "PAYPAL_OAUTH2";
    /**
     * Marketo Engage server-to-server OAuth2 (client_credentials grant). Unlike
     * browser-based OAuth2 flows, there is no authorization-code handshake — the
     * user provides munchkinId + clientId + clientSecret via the credential modal.
     *
     * Per-customer base URL: every Marketo customer has a unique "Munchkin ID"
     * (format: `123-ABC-456`) that determines both the identity endpoint and the
     * REST API base URL: `https://{munchkin}.mktorest.com/`.
     *
     * Token endpoint (GET, credentials as query params — Marketo spec):
     *   `GET https://{munchkin}.mktorest.com/identity/oauth/token
     *        ?grant_type=client_credentials&client_id={clientId}&client_secret={clientSecret}`
     * Response: `{ access_token, token_type: 'bearer', expires_in: 3600, scope }`.
     * Tokens are 1-hour lived and are minted JIT by the runner on each flow run —
     * NOT persisted in Vault. Vault stores only `{ clientSecret }`.
     * Instance metadata stores `{ munchkinId, clientId }`.
     *
     * Resolved envelope:
     * `{ authType: 'MARKETO_OAUTH2', creds: { munchkinId, clientId, clientSecret, accessToken } }`.
     */
    ConnectorAuthTypeENUM["MARKETO_OAUTH2"] = "MARKETO_OAUTH2";
    /**
     * RingCentral OAuth2 authorization-code credential. The user grants access via
     * the browser OAuth flow (confidential server-side flow with HTTP Basic client auth
     * on token exchange). Environment toggle (sandbox|production) is persisted in
     * instance.metadata; accountId and extensionId (discovered via
     * GET /restapi/v1.0/account/~/extension/~ post-token-exchange) are also metadata.
     * accessToken and refreshToken live in Vault via SecretRef.
     *
     * Token lifetimes: access ~1 hour, refresh ~7 days (rotates).
     * v1 deferred-refresh: stale token forces re-connect via modal.
     *
     * API base:
     *   sandbox:    https://platform.devtest.ringcentral.com
     *   production: https://platform.ringcentral.com
     *
     * Resolved envelope:
     * `{ authType: 'RINGCENTRAL_OAUTH2', creds: { environment, accountId, extensionId, accessToken, refreshToken } }`.
     */
    ConnectorAuthTypeENUM["RINGCENTRAL_OAUTH2"] = "RINGCENTRAL_OAUTH2";
    /**
     * Pinterest OAuth2 authorization-code credential. The user grants access via
     * the browser OAuth flow (confidential server-side flow with HTTP Basic client
     * auth on token exchange). username is discovered via
     * GET https://api.pinterest.com/v5/user_account post-exchange and stored in
     * instance.metadata. accessToken and refreshToken live in Vault via SecretRef.
     *
     * QUIRK: Pinterest does not expose a stable numeric user id. username is the
     * only identifier and can change if the user renames their account.
     *
     * Token lifetimes: access ~30 days, refresh ~1 year (rolling) when
     * `continuous_refresh=true` is sent on initial exchange.
     *
     * Resolved envelope:
     * `{ authType: 'PINTEREST_OAUTH2', creds: { username, accessToken, refreshToken } }`.
     */
    ConnectorAuthTypeENUM["PINTEREST_OAUTH2"] = "PINTEREST_OAUTH2";
    /**
     * Paylocity Web Link API server-to-server OAuth2 (client_credentials grant). Unlike
     * browser-based OAuth2 flows, there is no authorization-code handshake — the user
     * provides companyId + clientId + clientSecret via the credential modal.
     *
     * Fixed token endpoint (HTTP Basic auth, clientId:clientSecret):
     *   `POST https://api.paylocity.com/IdentityServer/connect/token`
     *   Body: `grant_type=client_credentials&scope=WebLinkAPI`
     *
     * There is NO per-customer subdomain — the API base is always:
     *   `https://api.paylocity.com/api/v2/`
     * The `companyId` is a per-customer identifier that forms path parameters on every
     * API call (e.g. `/api/v2/companies/{companyId}/employees`).
     *
     * Tokens are minted JIT by the runner on each flow run — NOT persisted in Vault.
     * Vault stores only `{ clientSecret }`. Instance metadata stores `{ companyId, clientId }`.
     *
     * Resolved envelope:
     * `{ authType: 'PAYLOCITY_OAUTH2', creds: { companyId, clientId, clientSecret, accessToken } }`.
     */
    ConnectorAuthTypeENUM["PAYLOCITY_OAUTH2"] = "PAYLOCITY_OAUTH2";
    /**
     * Salesforce Marketing Cloud (SFMC) server-to-server OAuth2 (client_credentials grant).
     * Unlike browser-based OAuth2 flows, there is no authorization-code handshake — the user
     * provides subdomain (TSSD) + clientId + clientSecret via the credential modal.
     *
     * Per-customer authentication endpoint: every SFMC tenant has a unique Tenant-Specific
     * Subdomain (TSSD, format: `mc[a-z0-9]+`, e.g. `mc0123456789`). Auth URL:
     *   `POST https://{subdomain}.auth.marketingcloudapis.com/v2/token`
     * Body: `grant_type=client_credentials&client_id={clientId}&client_secret={clientSecret}`
     *
     * Token response includes:
     *   - `access_token`      — Bearer token (lifetime varies, typically 20 min–1 hour)
     *   - `rest_instance_url` — per-tenant REST API base URL (MUST be used for all API calls;
     *                           NOT derived from subdomain — comes from the token response)
     *
     * Tokens are minted JIT by the runner on each flow run — NOT persisted in Vault.
     * Vault stores only `{ clientSecret }`. Instance metadata stores `{ subdomain, clientId }`.
     * `restInstanceUrl` is NOT stored — it is re-fetched on each resolve (JIT mint).
     *
     * Resolved envelope:
     * `{ authType: 'SFMC_OAUTH2', creds: { subdomain, clientId, clientSecret, accessToken, restInstanceUrl } }`.
     */
    ConnectorAuthTypeENUM["SFMC_OAUTH2"] = "SFMC_OAUTH2";
    /**
     * Cvent event-management platform OAuth2 (client_credentials grant).
     * Unlike browser-based OAuth2 flows, there is no authorization-code handshake — the user
     * provides clientId + clientSecret via the credential modal.
     *
     * Fixed token endpoint (same for all customers — NO per-tenant subdomain):
     *   `POST https://api-platform.cvent.com/ea/oauth2/token`
     *   Authorization: Basic base64(clientId:clientSecret)
     *   Body: `grant_type=client_credentials&scope=read_event_basic read_attendee_basic`
     *
     * Tokens are minted JIT on every flow run — NOT persisted in Vault.
     * Vault stores only `{ clientSecret }`. Instance metadata stores `{ clientId }`.
     *
     * Resolved envelope:
     * `{ authType: 'CVENT_OAUTH2', creds: { clientId, clientSecret, accessToken } }`.
     */
    ConnectorAuthTypeENUM["CVENT_OAUTH2"] = "CVENT_OAUTH2";
    /**
     * Coupa spend-management platform OAuth2 (client_credentials grant).
     * Unlike browser-based OAuth2 flows, there is no authorization-code handshake — the user
     * provides instanceName + clientId + clientSecret via the credential modal.
     *
     * Per-customer authentication endpoint: every Coupa tenant has a unique instance subdomain
     * (e.g. `acme` for acme.coupahost.com). Token URL:
     *   `POST https://{instanceName}.coupahost.com/oauth2/token`
     *   Authorization: Basic base64(clientId:clientSecret)
     *   Body: `grant_type=client_credentials&scope=core.purchase_order.read core.supplier.read core.invoice.read core.user.read`
     *
     * API base URL: `https://{instanceName}.coupahost.com/api/`
     *
     * SSRF guard: instanceName is regex-validated (`/^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$/i`)
     * at BOTH the DTO class-validator layer AND inside the runner's URL helpers (defense-in-depth).
     *
     * Tokens are minted JIT on every flow run — NOT persisted in Vault.
     * Vault stores only `{ clientSecret }`. Instance metadata stores `{ instanceName, clientId }`.
     *
     * Resolved envelope:
     * `{ authType: 'COUPA_OAUTH2', creds: { instanceName, clientId, clientSecret, accessToken } }`.
     */
    ConnectorAuthTypeENUM["COUPA_OAUTH2"] = "COUPA_OAUTH2";
    /**
     * Azure Cosmos DB master-key credential — two-field shape (endpoint + key).
     * `endpoint` is the full Cosmos DB account URL (`https://<account>.documents.azure.com:443/`)
     * and lives on instance.metadata (non-sensitive). `key` is the account primary master key
     * (long base64 string, ~88 chars) and lives in Vault.
     *
     * The `@azure/cosmos` SDK signs every outbound request locally using HMAC-SHA256
     * derived from the master key — there is NO JIT token mint and NO browser OAuth flow.
     *
     * SSRF guard: endpoint host-suffix is validated against `.documents.azure.com` at BOTH
     * the DTO layer and inside `makeCosmosClient` in the runner.
     *
     * Vault stores: `{ key }` ONLY.
     * Instance metadata stores: `{ endpoint }`.
     *
     * Resolved envelope:
     * `{ authType: 'AZURE_COSMOS_KEY', creds: { endpoint, key } }`.
     */
    ConnectorAuthTypeENUM["AZURE_COSMOS_KEY"] = "AZURE_COSMOS_KEY";
    /**
     * MongoDB connection-string credential — a single secret `connectionString`
     * (full MongoDB URI, e.g. `mongodb+srv://user:pass@cluster.mongodb.net/mydb`)
     * lives entirely in Vault. An optional `database` override lives in
     * instance.metadata (non-secret) and overrides the database segment of the
     * URI at runtime.
     *
     * Using a dedicated authType (rather than the generic API_KEY) lets
     * `materialiseMongoDb` (svc
     * `src/connectors/internal/credentials/vendors/mongodb.credentials.ts`) read
     * `parsed.connectionString` and `instance.metadata.database` without
     * conflicting with the generic API_KEY contract.
     *
     * Vault stores: `{ connectionString }`.
     * Instance metadata stores: `{ database? }`.
     *
     * Resolved envelope:
     * `{ authType: 'MONGODB_CONNECTION_STRING', creds: { connectionString, database? } }`.
     */
    ConnectorAuthTypeENUM["MONGODB_CONNECTION_STRING"] = "MONGODB_CONNECTION_STRING";
    /**
     * WooCommerce REST API credential — consumer key + consumer secret (both
     * password-typed, both in Vault) + store URL (text, in instance.metadata).
     *
     * Using a dedicated authType (rather than the generic API_KEY) lets
     * `materialiseWoocommerce` (svc
     * `src/connectors/internal/credentials/vendors/woocommerce.credentials.ts`)
     * read `parsed.consumerKey`, `parsed.consumerSecret`, and
     * `instance.metadata.storeUrl` without conflicting with the generic
     * API_KEY contract.
     *
     * Vault stores: `{ consumerKey, consumerSecret }`.
     * Instance metadata stores: `{ storeUrl }`.
     *
     * Resolved envelope:
     * `{ authType: 'WOOCOMMERCE_API_KEY', creds: { storeUrl, consumerKey, consumerSecret } }`.
     */
    ConnectorAuthTypeENUM["WOOCOMMERCE_API_KEY"] = "WOOCOMMERCE_API_KEY";
    /**
     * Domo data-platform OAuth2 (client_credentials grant).
     * Unlike browser-based OAuth2 flows, there is no authorization-code handshake — the user
     * provides clientId + clientSecret via the credential modal.
     *
     * Fixed token endpoint (same for all customers — NO per-tenant subdomain):
     *   `POST https://api.domo.com/oauth/token?grant_type=client_credentials&scope=data%20user`
     *   Authorization: Basic base64(clientId:clientSecret)
     *
     * Tokens are minted JIT on every flow run — NOT persisted in Vault.
     * Vault stores only `{ clientSecret }`. Instance metadata stores `{ clientId }`.
     *
     * Resolved envelope:
     * `{ authType: 'DOMO_OAUTH2', creds: { clientId, clientSecret, accessToken } }`.
     */
    ConnectorAuthTypeENUM["DOMO_OAUTH2"] = "DOMO_OAUTH2";
    /**
     * SugarCRM OAuth2 password grant (server-to-server, no browser flow).
     * The user provides an instance URL, username, password, clientId (default 'sugar'),
     * and optional clientSecret. Tokens are minted JIT on every resolve.
     *
     * Token endpoint: `POST {instanceUrl}/rest/v11/oauth2/token`
     * Body: `{ grant_type: 'password', client_id, client_secret, username, password, platform: 'base' }`
     *
     * SSRF guard on instanceUrl: enforced at svc validate time (DNS-resolving) and
     * in the runner client factory (assertPublicUrl).
     *
     * Vault stores: `{ password, clientSecret? }`.
     * Instance metadata stores: `{ instanceUrl, username, clientId }`.
     *
     * Resolved envelope:
     * `{ authType: 'SUGARCRM_OAUTH2', creds: { instanceUrl, username, clientId, accessToken } }`.
     */
    ConnectorAuthTypeENUM["SUGARCRM_OAUTH2"] = "SUGARCRM_OAUTH2";
    /**
     * ZoomInfo PKI / JWT server-to-server authentication.
     * Unlike browser-based OAuth2 flows, there is no authorization-code handshake — the user
     * provides username + clientId + RSA privateKey (PEM) via the credential modal.
     *
     * Auth flow:
     *   1. Build a JWT signed with RS256 using the privateKey.
     *      Claims: `{ aud: "enterprise_api", iss: "kineticflux", username, client_id, iat, exp }`
     *   2. POST that JWT as `Authorization: Bearer {clientJWT}` to
     *      `https://api.zoominfo.com/authenticate`
     *   3. The response `{ jwt }` is the actual ZoomInfo access token (~60 min lifetime).
     *   4. Use `Authorization: Bearer {jwt}` against `https://api.zoominfo.com/`.
     *
     * Fixed host: api.zoominfo.com — NO per-tenant subdomain, NO SSRF guard needed.
     * Vault stores only: `{ privateKey }`. Instance metadata stores: `{ username, clientId }`.
     *
     * Resolved envelope:
     * `{ authType: 'ZOOMINFO_PKI', creds: { username, clientId, accessToken } }`.
     */
    ConnectorAuthTypeENUM["ZOOMINFO_PKI"] = "ZOOMINFO_PKI";
    /**
     * Anaplan Basic authentication (username + password, JIT token mint in svc).
     *
     * The user provides username + password via the credential modal. svc mints a
     * short-lived AnaplanAuthToken from `https://auth.anaplan.com/token/authenticate`
     * (HTTP Basic header: `Authorization: Basic base64(username:password)`) and
     * returns only the minted token to the runner — the password NEVER leaves svc.
     *
     * Fixed authentication host: auth.anaplan.com
     * Fixed API base: https://api.anaplan.com/2/0
     * No per-tenant subdomain — NO SSRF guard needed.
     *
     * Vault stores: `{ password }`. Instance metadata stores: `{ username }`.
     *
     * Resolved envelope:
     * `{ authType: 'ANAPLAN_BASIC', creds: { username, accessToken } }`
     * where `accessToken` is the minted AnaplanAuthToken tokenValue string.
     * Runner sends: `Authorization: AnaplanAuthToken {accessToken}`.
     */
    ConnectorAuthTypeENUM["ANAPLAN_BASIC"] = "ANAPLAN_BASIC";
    /**
     * LDAP simple bind credential — three-field shape (url + bindDN + bindPassword).
     * The runner opens an `ldapts` Client against the url, performs a simple bind
     * with bindDN + bindPassword, runs the requested action, and always unbinds
     * in a finally block.  No JIT token mint occurs — the bindPassword reaches
     * the runner directly.
     *
     * NOTE: The cloud runner targets PUBLICLY-REACHABLE LDAPS endpoints
     * (e.g. JumpCloud `ldaps://ldap.jumpcloud.com:636`).  Private-network LDAP
     * via the on-prem agent runner is future work; the SSRF guard correctly
     * blocks private hosts for cloud instances.
     *
     * Vault stores: `{ bindPassword }`.
     * Instance metadata stores: `{ url, bindDN }`.
     *
     * Resolved envelope:
     * `{ authType: 'LDAP_BIND', creds: { url: string, bindDN: string, bindPassword: string } }`.
     *
     * The bindPassword MUST NOT appear in any log or error message.
     */
    ConnectorAuthTypeENUM["LDAP_BIND"] = "LDAP_BIND";
    /**
     * AdRoll (NextRoll) OAuth2 authorization-code credential. The user grants
     * access via the browser OAuth flow on services.adroll.com. After the
     * handshake, svc discovers the user's primary advertisable EID via
     * GET https://api.nextroll.com/api/v1/organization/get_advertisables and
     * stores it in instance.metadata. accessToken and refreshToken live in Vault.
     *
     * Key quirk: EVERY NextRoll API call requires both:
     *   `Authorization: Bearer {accessToken}` AND `?apikey={clientId}` query param.
     * The `apikey` is the app's Client ID (platform env var `ADROLL_CLIENT_ID`),
     * NOT a per-instance secret — it is read by the runner from env at call time.
     *
     * Access tokens expire ~24 hours; refresh tokens are ~1 year (rolling).
     * v1 deferred-refresh: stale token forces re-connect via OAuth modal.
     *
     * Auth endpoints:
     *   Authorize: https://services.adroll.com/auth/authorize
     *   Token:     https://services.adroll.com/auth/token
     * Scope: "all" (single scope granting full API access).
     *
     * Vault stores: `{ accessToken, refreshToken }`.
     * Instance metadata stores: `{ advertisableEid, grantedScope? }`.
     *
     * Resolved envelope:
     * `{ authType: 'ADROLL_OAUTH2', creds: { advertisableEid, accessToken, refreshToken } }`.
     */
    ConnectorAuthTypeENUM["ADROLL_OAUTH2"] = "ADROLL_OAUTH2";
    /**
     * OneLogin OAuth2 client_credentials — server-to-server identity platform integration.
     * Three user-supplied fields: subdomain (tenant subdomain, e.g. `acme` for
     * acme.onelogin.com), clientId, and clientSecret. The subdomain drives BOTH the
     * token endpoint and the API base URL.
     *
     * Token endpoint (HTTP Basic auth — base64(clientId:clientSecret)):
     *   `POST https://{subdomain}.onelogin.com/auth/oauth2/v2/token`
     *   Headers: `Authorization: Basic base64("{clientId}:{clientSecret}")`
     *   Body:    `{"grant_type":"client_credentials"}`
     *
     * API base: `https://{subdomain}.onelogin.com`
     * Bearer: `Authorization: Bearer {accessToken}`
     *
     * SSRF guard: `subdomain` must match `/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$|^[a-z0-9]{2}$/i`
     * enforced at DTO layer AND runner URL helpers (defense-in-depth).
     *
     * Vault stores only: `{ clientSecret }`.
     * Instance metadata stores: `{ subdomain, clientId }`.
     *
     * Resolved envelope:
     * `{ authType: 'ONELOGIN_OAUTH2', creds: { subdomain, clientId, clientSecret, accessToken } }`.
     */
    ConnectorAuthTypeENUM["ONELOGIN_OAUTH2"] = "ONELOGIN_OAUTH2";
    /**
     * Gusto OAuth2 authorization-code credential (payroll / HR). The user grants
     * access via the browser OAuth flow; after the handshake svc calls
     * `GET /v1/token_info` to discover the company the token is scoped to and
     * stores its `resource.uuid` on instance.metadata as `companyUuid`.
     *
     * Auth endpoints (environment-dependent — see `environment` below):
     *   Authorize: `{apiBase}/oauth/authorize`
     *   Token:     `{apiBase}/oauth/token`
     * where `apiBase` is `https://api.gusto.com` (production) or
     * `https://api.gusto-demo.com` (demo). Both are FIXED vendor hostnames
     * selected from a closed two-entry map by the `environment` value — never
     * interpolated from user input, so there is no SSRF surface.
     *
     * CRITICAL token semantics: the access token lives only **2 hours** and the
     * refresh token is **single-use** (Gusto invalidates it the moment it is
     * redeemed and returns a replacement). svc therefore refreshes JIT at
     * resolve-time and MUST persist the rotated refresh token — a dropped
     * rotation strands the connection and forces the user to reconnect. The
     * runner never receives the refresh token.
     *
     * Every API request additionally carries `X-Gusto-API-Version` pinning the
     * dated API version the components were written against.
     *
     * Vault stores: `{ accessToken, refreshToken, accessTokenExpiresAt? }`.
     * Instance metadata stores: `{ companyUuid, environment, grantedScope? }`.
     *
     * Resolved envelope:
     * `{ authType: 'GUSTO_OAUTH2', creds: { companyUuid, environment, accessToken } }`.
     */
    ConnectorAuthTypeENUM["GUSTO_OAUTH2"] = "GUSTO_OAUTH2";
    /**
     * Square OAuth2 authorization-code credential (payments / commerce). The
     * user grants access via the browser OAuth flow; the token response itself
     * carries `merchant_id`, and svc additionally reads `GET /v2/locations` to
     * record the seller's primary location for display and as the default
     * `location_id` on components that need one.
     *
     * Auth endpoints (environment-dependent — see `environment` below):
     *   Authorize: `{apiBase}/oauth2/authorize`
     *   Token:     `{apiBase}/oauth2/token`
     * where `apiBase` is `https://connect.squareup.com` (production) or
     * `https://connect.squareupsandbox.com` (sandbox). Both are FIXED vendor
     * hostnames selected from a closed two-entry map by the `environment`
     * value — never interpolated from user input, so there is no SSRF surface.
     *
     * Token semantics: access tokens expire after **30 days**; refresh tokens
     * obtained through the authorization-code flow do not expire until revoked
     * and are multi-use. svc refreshes JIT at resolve-time behind an
     * expiry-aware gate and persists the result; the runner never receives the
     * refresh token or the client secret.
     *
     * Every API request carries `Square-Version` pinning the dated API version
     * the components were written against.
     *
     * Vault stores: `{ accessToken, refreshToken, accessTokenExpiresAt? }`.
     * Instance metadata stores: `{ merchantId, environment, locationId?, merchantName? }`.
     *
     * Resolved envelope:
     * `{ authType: 'SQUARE_OAUTH2', creds: { merchantId, environment, accessToken, locationId? } }`.
     */
    ConnectorAuthTypeENUM["SQUARE_OAUTH2"] = "SQUARE_OAUTH2";
    /**
     * monday.com OAuth2 authorization-code credential (work management). The
     * user grants access via the browser OAuth flow against the monday App
     * registered by the platform.
     *
     * Auth endpoints (FIXED hosts — no per-tenant subdomain, so no SSRF surface):
     *   Authorize: `https://auth.monday.com/oauth2/authorize`
     *   Token:     `https://auth.monday.com/oauth2/token`
     *
     * Token semantics: monday access tokens **do not expire** and there are **no
     * refresh tokens** — "Tokens do not expire and are valid until the user
     * uninstalls your app. Our OAuth flow does not support refresh tokens."
     * (https://developer.monday.com/apps/docs/oauth). Same permanent-token model
     * as {@link NOTION_OAUTH2}, so there is no JIT refresh on the resolve path
     * and nothing to rotate or persist back.
     *
     * WHY THIS EXISTS ALONGSIDE `API_KEY`: monday signs webhook deliveries with
     * an HS256 JWT (the `MONDAY_JWT` signature strategy) ONLY when the webhook
     * was created by an app/OAuth token. A board webhook created with a personal
     * API token — the `API_KEY` arm — is delivered UNSIGNED and is therefore
     * rejected fail-closed by the webhook ingress. `monday_webhook_trigger` only
     * works end-to-end on a connection made through this authType.
     *
     * HEADER FORM DIFFERS FROM THE `API_KEY` ARM. monday's token response sets
     * `token_type: "Bearer"` and its OAuth docs state "All monday OAuth tokens
     * are *bearer* tokens", so an OAuth token is presented as
     * `Authorization: Bearer <accessToken>`, whereas a personal API token is
     * presented RAW (`Authorization: <apiToken>`). The two arms are therefore NOT
     * shape-compatible and must not be collapsed behind one `applyAuth`.
     *
     * Vault stores: `{ accessToken }`.
     * Instance metadata stores: `{ accountId?, accountName?, userId?, grantedScope? }`.
     *
     * Resolved envelope:
     * `{ authType: 'MONDAY_OAUTH2', creds: { accessToken } }`.
     */
    ConnectorAuthTypeENUM["MONDAY_OAUTH2"] = "MONDAY_OAUTH2";
    /**
     * DocuSign OAuth2 authorization-code credential (e-signature), beside the
     * pasted access token of the `API_KEY` arm, which ends after 8 hours.
     *
     * Auth endpoints (FIXED hosts, by the environment of our app at DocuSign):
     *   `https://account.docusign.com/oauth/...` or, for developer accounts,
     *   `https://account-d.docusign.com/oauth/...`
     * The address of the API is the account's own, from `GET /oauth/userinfo`.
     *
     * svc renews the access token at resolve time and stores the refresh token
     * that DocuSign gives with it. The runner never receives a refresh token.
     *
     * Vault stores: `{ accessToken, refreshToken, accessTokenExpiresAt }`.
     * Instance metadata stores: `{ environment, accountId, baseUrl, userId, accountName }`.
     *
     * Resolved envelope, the same fields as the `API_KEY` arm:
     * `{ authType: 'DOCUSIGN_OAUTH2', creds: { accessToken, accountId, baseUrl } }`.
     */
    ConnectorAuthTypeENUM["DOCUSIGN_OAUTH2"] = "DOCUSIGN_OAUTH2";
})(ConnectorAuthTypeENUM || (ConnectorAuthTypeENUM = {}));
