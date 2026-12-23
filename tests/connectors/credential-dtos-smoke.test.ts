/**
 * DTO-TEST-008: table-driven smoke sweep over every credential DTO exported
 * from `src/connectors/credentials/index.ts`.
 *
 * Finding (2026-07-01 kineticflux review, DTO-TEST-008): roughly half of the
 * 72 credential DTOs were imported by no test at all — not even the minimal
 * "valid instance passes validate()" smoke that credential-api-property.test.ts
 * already does for the 15 DTOs it covers.
 *
 * Fix: ONE table (`CASES`) mapping every exported `*CredentialsDTO` class to a
 * minimal, format-valid fixture. For each entry:
 *   1. plainToInstance + validate() the valid fixture → expect 0 errors.
 *   2. plainToInstance + validate() an empty `{}` → expect >= 1 error, UNLESS
 *      the DTO genuinely has zero required fields (only
 *      GenericHttpNoneCredentialsDTO qualifies — see its case below), in
 *      which case {} is asserted to ALSO produce 0 errors, with a comment
 *      explaining why.
 *
 * A trailing "coverage completeness" describe block asserts that every
 * function-typed export of the credentials barrel whose name ends in
 * `CredentialsDTO` has a corresponding entry in CASES — so a FUTURE DTO added
 * to the barrel without a fixture fails this sweep (the finding's own
 * suggested fix), rather than silently joining the untested half.
 *
 * This file does not replace the more targeted format/SSRF suites
 * (credential-format-validators.test.ts, credential-ssrf-urls.test.ts,
 * credential-ringcentral-validators.test.ts, credential-smtp-validators.test.ts,
 * kafka-broker-ssrf.test.ts, credential-api-property.test.ts) — several
 * fixtures below intentionally reuse values already proven valid there for
 * consistency. The point of this file is completeness: no DTO is left
 * entirely absent from a validate() smoke, even one that is separately
 * covered in depth elsewhere.
 */
import 'reflect-metadata';

import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

import * as CredentialsBarrel from '../../src/connectors/credentials/index.js';

import { SftpCredentialsDTO } from '../../src/connectors/credentials/sftp-credentials.dto.js';
import { S3CredentialsDTO } from '../../src/connectors/credentials/s3-credentials.dto.js';
import { SlackBotTokenCredentialsDTO } from '../../src/connectors/credentials/slack-bot-token-credentials.dto.js';
import { SlackOAuth2CredentialsDTO } from '../../src/connectors/credentials/slack-oauth2-credentials.dto.js';
import { AdpMTLSOAuth2CredentialsDTO } from '../../src/connectors/credentials/adp-mtls-oauth2-credentials.dto.js';
import { GenericHttpNoneCredentialsDTO } from '../../src/connectors/credentials/generic-http-none-credentials.dto.js';
import { GenericHttpBearerCredentialsDTO } from '../../src/connectors/credentials/generic-http-bearer-credentials.dto.js';
import { GenericHttpBasicCredentialsDTO } from '../../src/connectors/credentials/generic-http-basic-credentials.dto.js';
import { GenericHttpApiKeyCredentialsDTO } from '../../src/connectors/credentials/generic-http-api-key-credentials.dto.js';
import { GenericHttpOAuth2ClientCredentialsCredentialsDTO } from '../../src/connectors/credentials/generic-http-oauth2-client-credentials.dto.js';
import { ApiKeyCredentialsDTO } from '../../src/connectors/credentials/api-key-credentials.dto.js';
import { AzureBlobCredentialsDTO } from '../../src/connectors/credentials/azure-blob-credentials.dto.js';
import { SalesforceClientCredentialsDTO } from '../../src/connectors/credentials/salesforce-client-credentials.dto.js';
import { GoogleOAuth2CredentialsDTO } from '../../src/connectors/credentials/google-oauth2-credentials.dto.js';
import { GoogleOAuth2CredentialsInputDTO } from '../../src/connectors/credentials/google-oauth2-credentials-input.dto.js';
import { OllamaCredentialsDTO } from '../../src/connectors/credentials/ollama-credentials.dto.js';
import { TwilioCredentialsDTO } from '../../src/connectors/credentials/twilio-credentials.dto.js';
import { AwsSnsCredentialsDTO } from '../../src/connectors/credentials/aws-sns-credentials.dto.js';
import { DiscordWebhookCredentialsDTO } from '../../src/connectors/credentials/discord-webhook-credentials.dto.js';
import { SendgridCredentialsDTO } from '../../src/connectors/credentials/sendgrid-credentials.dto.js';
import { SmtpCredentialsDTO } from '../../src/connectors/credentials/smtp-credentials.dto.js';
import { PostgresCredentialsDTO } from '../../src/connectors/credentials/postgres-credentials.dto.js';
import { MysqlCredentialsDTO } from '../../src/connectors/credentials/mysql-credentials.dto.js';
import { MssqlCredentialsDTO } from '../../src/connectors/credentials/mssql-credentials.dto.js';
import { ZendeskApiTokenCredentialsDTO } from '../../src/connectors/credentials/zendesk-api-token-credentials.dto.js';
import { ZendeskOAuth2CredentialsDTO } from '../../src/connectors/credentials/zendesk-oauth2-credentials.dto.js';
import { GoogleServiceAccountCredentialsDTO } from '../../src/connectors/credentials/google-service-account-credentials.dto.js';
import { GitHubPatCredentialsDTO } from '../../src/connectors/credentials/github-pat-credentials.dto.js';
import { GitHubAppCredentialsDTO } from '../../src/connectors/credentials/github-app-credentials.dto.js';
import { MicrosoftOAuth2CredentialsDTO } from '../../src/connectors/credentials/microsoft-oauth2-credentials.dto.js';
import { AwsAccessKeyCredentialsDTO } from '../../src/connectors/credentials/aws-access-key-credentials.dto.js';
import { KafkaSaslCredentialsDTO } from '../../src/connectors/credentials/kafka-sasl-credentials.dto.js';
import { SnowflakeKeypairCredentialsDTO } from '../../src/connectors/credentials/snowflake-keypair-credentials.dto.js';
import { SnowflakePasswordCredentialsDTO } from '../../src/connectors/credentials/snowflake-password-credentials.dto.js';
import { DatabricksPatCredentialsDTO } from '../../src/connectors/credentials/databricks-pat-credentials.dto.js';
import { NotionInternalCredentialsDTO } from '../../src/connectors/credentials/notion-internal-credentials.dto.js';
import { NotionOAuth2CredentialsDTO } from '../../src/connectors/credentials/notion-oauth2-credentials.dto.js';
import { AirtablePatCredentialsDTO } from '../../src/connectors/credentials/airtable-pat-credentials.dto.js';
import { AirtableOAuth2CredentialsDTO } from '../../src/connectors/credentials/airtable-oauth2-credentials.dto.js';
import { JiraApiTokenCredentialsDTO } from '../../src/connectors/credentials/jira-api-token-credentials.dto.js';
import { JiraOAuth2CredentialsDTO } from '../../src/connectors/credentials/jira-oauth2-credentials.dto.js';
import { GustoOAuth2CredentialsDTO } from '../../src/connectors/credentials/gusto-oauth2-credentials.dto.js';
import { SquareOAuth2CredentialsDTO } from '../../src/connectors/credentials/square-oauth2-credentials.dto.js';
import { MondayOAuth2CredentialsDTO } from '../../src/connectors/credentials/monday-oauth2-credentials.dto.js';
import { ShopifyAccessTokenCredentialsDTO } from '../../src/connectors/credentials/shopify-access-token-credentials.dto.js';
import { ShopifyOAuth2CredentialsDTO } from '../../src/connectors/credentials/shopify-oauth2-credentials.dto.js';
import { IntercomAccessTokenCredentialsDTO } from '../../src/connectors/credentials/intercom-access-token-credentials.dto.js';
import { IntercomOAuth2CredentialsDTO } from '../../src/connectors/credentials/intercom-oauth2-credentials.dto.js';
import { LinearApiKeyCredentialsDTO } from '../../src/connectors/credentials/linear-api-key-credentials.dto.js';
import { LinearOAuth2CredentialsDTO } from '../../src/connectors/credentials/linear-oauth2-credentials.dto.js';
import { RedisConnectionCredentialsDTO } from '../../src/connectors/credentials/redis-connection-credentials.dto.js';
import { RabbitMqUserpassCredentialsDTO } from '../../src/connectors/credentials/rabbitmq-userpass-credentials.dto.js';
import { QuickbooksOAuth2CredentialsDTO } from '../../src/connectors/credentials/quickbooks-oauth2-credentials.dto.js';
import { XeroOAuth2CredentialsDTO } from '../../src/connectors/credentials/xero-oauth2-credentials.dto.js';
import { ZoomOAuth2CredentialsDTO } from '../../src/connectors/credentials/zoom-oauth2-credentials.dto.js';
import { LinkedinOAuth2CredentialsDTO } from '../../src/connectors/credentials/linkedin-oauth2-credentials.dto.js';
import { PaypalOAuth2CredentialsDTO, PaypalEnvironmentENUM } from '../../src/connectors/credentials/paypal-oauth2-credentials.dto.js';
import { MarketoOAuth2CredentialsDTO } from '../../src/connectors/credentials/marketo-oauth2-credentials.dto.js';
import { RingcentralOAuth2CredentialsDTO, RingcentralEnvironmentENUM } from '../../src/connectors/credentials/ringcentral-oauth2-credentials.dto.js';
import { PinterestOAuth2CredentialsDTO } from '../../src/connectors/credentials/pinterest-oauth2-credentials.dto.js';
import { SfmcOAuth2CredentialsDTO } from '../../src/connectors/credentials/sfmc-oauth2-credentials.dto.js';
import { PaylocityOAuth2CredentialsDTO } from '../../src/connectors/credentials/paylocity-oauth2-credentials.dto.js';
import { CventOAuth2CredentialsDTO } from '../../src/connectors/credentials/cvent-oauth2-credentials.dto.js';
import { CoupaOAuth2CredentialsDTO } from '../../src/connectors/credentials/coupa-oauth2-credentials.dto.js';
import { AzureCosmosKeyCredentialsDTO } from '../../src/connectors/credentials/azure-cosmos-key-credentials.dto.js';
import { MongoDbConnectionStringCredentialsDTO } from '../../src/connectors/credentials/mongodb-connection-string-credentials.dto.js';
import { WoocommerceApiKeyCredentialsDTO } from '../../src/connectors/credentials/woocommerce-api-key-credentials.dto.js';
import { DomoOAuth2CredentialsDTO } from '../../src/connectors/credentials/domo-oauth2-credentials.dto.js';
import { SugarcrmOAuth2CredentialsDTO } from '../../src/connectors/credentials/sugarcrm-oauth2-credentials.dto.js';
import { ZoominfoPkiCredentialsDTO } from '../../src/connectors/credentials/zoominfo-pki-credentials.dto.js';
import { AnaplanBasicCredentialsDTO } from '../../src/connectors/credentials/anaplan-basic-credentials.dto.js';
import { LdapBindCredentialsDTO } from '../../src/connectors/credentials/ldap-bind-credentials.dto.js';
import { AdrollOAuth2CredentialsDTO } from '../../src/connectors/credentials/adroll-oauth2-credentials.dto.js';
import { OneloginOAuth2CredentialsDTO } from '../../src/connectors/credentials/onelogin-oauth2-credentials.dto.js';

/** Any credential DTO class — constructor shape only, no property assumptions. */
type AnyCredentialCtor = new (...args: unknown[]) => object;

interface CredentialCase {
  readonly label: string;
  readonly cls: AnyCredentialCtor;
  /** Minimal fixture satisfying every required (non-@IsOptional) field's format constraints. */
  readonly valid: Record<string, unknown>;
  /**
   * Set true ONLY when the DTO genuinely has zero required fields, so `{}`
   * is itself a valid instance. As of this writing only
   * GenericHttpNoneCredentialsDTO qualifies (see its case below for why).
   */
  readonly noRequiredFields?: boolean;
  /**
   * Set true ONLY for a class with ZERO class-validator decorators anywhere
   * on it (GenericHttpNoneCredentialsDTO's body is `{}` — no fields at all).
   * class-validator's `validate()` has a built-in safety check
   * (`forbidUnknownValues`, default true) that returns a synthetic
   * "unknownValue" error for any object with no validation metadata
   * whatsoever, as a guard against accidentally validating a plain object
   * that was never meant to be class-validated. That guard is irrelevant
   * here — this DTO is decorator-free BY DESIGN (authType=NONE has no
   * credential data) — so we explicitly opt out of it for this one case.
   */
  readonly noDecoratorsAtAll?: boolean;
}

async function errorCount(instance: object, opts?: { forbidUnknownValues?: boolean }): Promise<number> {
  const errs = await validate(instance, opts);
  return errs.reduce((n, e) => n + Object.keys(e.constraints ?? {}).length, 0);
}

// Reused PEM shapes (mirrors the style already established in
// credential-ssrf-urls.test.ts / credential-format-validators.test.ts).
const PEM_CERT = '-----BEGIN CERTIFICATE-----\n' + 'M'.repeat(120) + '\n-----END CERTIFICATE-----';
const PEM_KEY = '-----BEGIN PRIVATE KEY-----\n' + 'M'.repeat(120) + '\n-----END PRIVATE KEY-----';
const PEM_RSA_KEY = '-----BEGIN RSA PRIVATE KEY-----\n' + 'M'.repeat(120) + '\n-----END RSA PRIVATE KEY-----';

// One entry per class exported from src/connectors/credentials/index.ts.
// Ordered to match that barrel's export order for easy side-by-side diffing.
const CASES: readonly CredentialCase[] = [
  {
    label: 'SftpCredentialsDTO',
    cls: SftpCredentialsDTO,
    valid: {
      host: 'sftp.partner.example.com',
      username: 'svc_kineticflux',
      authMode: 'password',
      password: 'supersecret',
    },
  },
  {
    label: 'S3CredentialsDTO',
    cls: S3CredentialsDTO,
    valid: {
      accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
      secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
      region: 'us-east-1',
      bucket: 'my-data',
    },
  },
  {
    label: 'SlackBotTokenCredentialsDTO',
    cls: SlackBotTokenCredentialsDTO,
    valid: { botToken: 'xoxb-1234567890-1234567890-AbCdEfGhIjKlMnOpQrStUvWx' },
  },
  {
    label: 'SlackOAuth2CredentialsDTO',
    cls: SlackOAuth2CredentialsDTO,
    valid: {
      accessToken: 'xoxb-1234567890-1234567890-AbCdEfGhIjKlMnOpQrStUvWx',
      workspaceId: 'T12345ABCDE',
      workspaceName: 'Acme Inc',
    },
  },
  {
    label: 'AdpMTLSOAuth2CredentialsDTO',
    cls: AdpMTLSOAuth2CredentialsDTO,
    valid: {
      clientId: 'adp-client-id',
      clientSecret: 'adp-client-secret',
      certificatePem: PEM_CERT,
      privateKeyPem: PEM_KEY,
    },
  },
  {
    // GenericHttpNoneCredentialsDTO's class body is literally empty (authType=NONE —
    // there is no credential data at all). `{}` is the only, and therefore the
    // minimal valid, instance — so it also gets the "empty passes" assertion
    // instead of the usual "empty fails" one. See noDecoratorsAtAll doc above
    // for why forbidUnknownValues must be disabled for this one case.
    label: 'GenericHttpNoneCredentialsDTO',
    cls: GenericHttpNoneCredentialsDTO,
    valid: {},
    noRequiredFields: true,
    noDecoratorsAtAll: true,
  },
  {
    label: 'GenericHttpBearerCredentialsDTO',
    cls: GenericHttpBearerCredentialsDTO,
    valid: { token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.abc123signature' },
  },
  {
    label: 'GenericHttpBasicCredentialsDTO',
    cls: GenericHttpBasicCredentialsDTO,
    valid: { username: 'svc-account', password: 'hunter2' },
  },
  {
    label: 'GenericHttpApiKeyCredentialsDTO',
    cls: GenericHttpApiKeyCredentialsDTO,
    valid: { headerName: 'X-API-Key', value: 'sk_live_abc123secretvalue' },
  },
  {
    label: 'GenericHttpOAuth2ClientCredentialsCredentialsDTO',
    cls: GenericHttpOAuth2ClientCredentialsCredentialsDTO,
    valid: {
      clientId: 'my-app-client-id',
      clientSecret: 'my-app-client-secret',
      tokenUrl: 'https://auth.example.com/oauth/token',
    },
  },
  {
    label: 'ApiKeyCredentialsDTO',
    cls: ApiKeyCredentialsDTO,
    valid: { apiKey: 'sk_test_4eC39HqLyjWDarjtT1zdp7dc' },
  },
  {
    label: 'AzureBlobCredentialsDTO',
    cls: AzureBlobCredentialsDTO,
    valid: { accountName: 'mykineticfluxstorage', accountKey: 'EXAMPLE_BASE64_KEY_88_CHARS_LONG=' },
  },
  {
    label: 'SalesforceClientCredentialsDTO',
    cls: SalesforceClientCredentialsDTO,
    valid: {
      myDomainUrl: 'https://acme.my.salesforce.com',
      consumerKey: '3MVG9abcdefghijklmnopqrstuvwxyzKEY',
      consumerSecret: 'ABCDEF0123456789',
    },
  },
  {
    label: 'GoogleOAuth2CredentialsDTO',
    cls: GoogleOAuth2CredentialsDTO,
    valid: {
      refreshToken: '1//04abcdEFGHijklMNOPqrstuvWXyz_-1234567890',
      grantedScopes: ['https://www.googleapis.com/auth/gmail.send'],
    },
  },
  {
    label: 'GoogleOAuth2CredentialsInputDTO',
    cls: GoogleOAuth2CredentialsInputDTO,
    valid: {
      clientId: '123456789012-abcxyzabc.apps.googleusercontent.com',
      clientSecret: 'GOCSPX-abcdefghijklmnop',
      refreshToken: '1//04abcdEFGHijklMNOPqrstuvWXyz_-1234567890',
    },
  },
  {
    label: 'OllamaCredentialsDTO',
    cls: OllamaCredentialsDTO,
    valid: { baseUrl: 'http://public.example.com:11434' },
  },
  {
    label: 'TwilioCredentialsDTO',
    cls: TwilioCredentialsDTO,
    valid: { accountSid: 'AC0123456789abcdef0123456789abcdef', authToken: '0123456789abcdef0123456789abcdef' },
  },
  {
    label: 'AwsSnsCredentialsDTO',
    cls: AwsSnsCredentialsDTO,
    valid: {
      accessKeyId: 'AKIAEXAMPLEEXAMPLE12',
      secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
      region: 'us-east-1',
    },
  },
  {
    label: 'DiscordWebhookCredentialsDTO',
    cls: DiscordWebhookCredentialsDTO,
    valid: {
      webhookUrl:
        'https://discord.com/api/webhooks/123456789012345678/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    },
  },
  {
    label: 'SendgridCredentialsDTO',
    cls: SendgridCredentialsDTO,
    valid: { apiKey: 'SG.xxxxxxxxxxxxxxxxxxxxxx.yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy' },
  },
  {
    label: 'SmtpCredentialsDTO',
    cls: SmtpCredentialsDTO,
    valid: { host: 'smtp.gmail.com', port: 587, secure: 'true', username: 'apikey', password: 'super-secret-password' },
  },
  {
    label: 'PostgresCredentialsDTO',
    cls: PostgresCredentialsDTO,
    valid: {
      host: 'db.example.com',
      port: '5432',
      database: 'production',
      username: 'app_user',
      password: 'super-secret-password',
      ssl: 'require',
    },
  },
  {
    label: 'MysqlCredentialsDTO',
    cls: MysqlCredentialsDTO,
    valid: {
      host: 'db.example.com',
      port: '3306',
      database: 'production',
      username: 'app_user',
      password: 'super-secret-password',
      ssl: 'require',
    },
  },
  {
    label: 'MssqlCredentialsDTO',
    cls: MssqlCredentialsDTO,
    valid: {
      server: 'sql.example.com',
      port: '1433',
      database: 'production',
      username: 'app_user',
      password: 'super-secret-password',
      encrypt: 'true',
    },
  },
  {
    label: 'ZendeskApiTokenCredentialsDTO',
    cls: ZendeskApiTokenCredentialsDTO,
    valid: {
      subdomain: 'acmedev',
      email: 'admin@acme.com',
      apiToken: 'aBcDeFgHiJkLmNoPqRsTuVwXyZ0123456789AbCdEfGh',
    },
  },
  {
    label: 'ZendeskOAuth2CredentialsDTO',
    cls: ZendeskOAuth2CredentialsDTO,
    valid: {
      subdomain: 'acmedev',
      accessToken: 'a1b2c3d4e5f6a1b2c3d4e5f6',
      refreshToken: 'r1s2t3u4v5w6r1s2t3u4v5w6',
    },
  },
  {
    label: 'GoogleServiceAccountCredentialsDTO',
    cls: GoogleServiceAccountCredentialsDTO,
    valid: {
      projectId: 'my-project-123',
      serviceAccountJson:
        '{"type":"service_account","project_id":"my-project-123","private_key_id":"abc123",' +
        '"private_key":"-----BEGIN PRIVATE KEY-----\\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcw...\\n-----END PRIVATE KEY-----\\n",' +
        '"client_email":"svc@my-project-123.iam.gserviceaccount.com"}',
    },
  },
  {
    label: 'GitHubPatCredentialsDTO',
    cls: GitHubPatCredentialsDTO,
    valid: { token: 'ghp_abcdefghijklmnopqrstuvwxyz0123456789AB' },
  },
  {
    label: 'GitHubAppCredentialsDTO',
    cls: GitHubAppCredentialsDTO,
    valid: { appId: '123456', privateKey: PEM_RSA_KEY, installationId: '78901234' },
  },
  {
    label: 'MicrosoftOAuth2CredentialsDTO',
    cls: MicrosoftOAuth2CredentialsDTO,
    valid: {
      tenantId: 'aaaabbbb-cccc-4ddd-8eee-ffff01234567',
      clientId: '11112222-3333-4444-8555-666677778888',
      clientSecret: 'my-client-secret',
      accessToken: 'access-token-value',
      refreshToken: 'refresh-token-value',
    },
  },
  {
    label: 'AwsAccessKeyCredentialsDTO',
    cls: AwsAccessKeyCredentialsDTO,
    valid: {
      accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
      secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
      region: 'us-east-1',
      queueUrl: 'https://sqs.us-east-1.amazonaws.com/123456789012/my-queue',
    },
  },
  {
    label: 'KafkaSaslCredentialsDTO',
    cls: KafkaSaslCredentialsDTO,
    valid: {
      brokers: 'kafka.example.com:9092',
      saslMechanism: 'PLAIN',
      username: 'my-kafka-user',
      password: 'super-secret',
      ssl: true,
    },
  },
  {
    label: 'SnowflakeKeypairCredentialsDTO',
    cls: SnowflakeKeypairCredentialsDTO,
    valid: {
      account: 'acme-us-east-1',
      username: 'KINETICFLUX_SVC',
      privateKey: PEM_KEY,
      database: 'MY_DATABASE',
      warehouse: 'COMPUTE_WH',
      schema: 'PUBLIC',
    },
  },
  {
    label: 'SnowflakePasswordCredentialsDTO',
    cls: SnowflakePasswordCredentialsDTO,
    valid: {
      account: 'acme-us-east-1',
      username: 'KINETICFLUX_SVC',
      password: 'super-secret-password',
      database: 'MY_DATABASE',
      warehouse: 'COMPUTE_WH',
      schema: 'PUBLIC',
    },
  },
  {
    label: 'DatabricksPatCredentialsDTO',
    cls: DatabricksPatCredentialsDTO,
    valid: {
      host: 'adb-1234567890123456.7.azuredatabricks.net',
      token: 'dapi' + 'a1b2c3d4e5f6'.repeat(3),
      httpPath: '/sql/1.0/warehouses/abc123def456',
    },
  },
  {
    label: 'NotionInternalCredentialsDTO',
    cls: NotionInternalCredentialsDTO,
    valid: { token: 'secret_' + 'A'.repeat(20) },
  },
  {
    label: 'NotionOAuth2CredentialsDTO',
    cls: NotionOAuth2CredentialsDTO,
    valid: { accessToken: 'A'.repeat(24) },
  },
  {
    label: 'AirtablePatCredentialsDTO',
    cls: AirtablePatCredentialsDTO,
    valid: {
      token: 'patXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
    },
  },
  {
    label: 'AirtableOAuth2CredentialsDTO',
    cls: AirtableOAuth2CredentialsDTO,
    valid: { accessToken: 'a1b2c3d4e5f6a1b2c3d4', refreshToken: 'r1s2t3u4v5w6r1s2t3u4' },
  },
  {
    label: 'JiraApiTokenCredentialsDTO',
    cls: JiraApiTokenCredentialsDTO,
    valid: { domain: 'mycompany.atlassian.net', email: 'user@example.com', apiToken: 'A'.repeat(10) },
  },
  {
    label: 'JiraOAuth2CredentialsDTO',
    cls: JiraOAuth2CredentialsDTO,
    valid: { accessToken: 'A'.repeat(20), refreshToken: 'B'.repeat(20) },
  },
  {
    label: 'GustoOAuth2CredentialsDTO',
    cls: GustoOAuth2CredentialsDTO,
    valid: {
      companyUuid: 'a0a1b2c3-d4e5-4f60-8718-9a0b1c2d3e4f',
      environment: 'production',
      accessToken: 'A'.repeat(24),
      refreshToken: 'B'.repeat(24),
    },
  },
  {
    label: 'SquareOAuth2CredentialsDTO',
    cls: SquareOAuth2CredentialsDTO,
    valid: {
      merchantId: 'MLKC4S9FQXXXX',
      environment: 'production',
      accessToken: 'A'.repeat(24),
      refreshToken: 'B'.repeat(24),
    },
  },
  {
    // Single-field like Notion's: monday issues no refresh token and its
    // access tokens never expire, so there is nothing else in the envelope.
    label: 'MondayOAuth2CredentialsDTO',
    cls: MondayOAuth2CredentialsDTO,
    valid: { accessToken: 'A'.repeat(24) },
  },
  {
    label: 'ShopifyAccessTokenCredentialsDTO',
    cls: ShopifyAccessTokenCredentialsDTO,
    valid: { shop: 'my-store.myshopify.com', accessToken: 'A'.repeat(10) },
  },
  {
    label: 'ShopifyOAuth2CredentialsDTO',
    cls: ShopifyOAuth2CredentialsDTO,
    valid: { accessToken: 'A'.repeat(10) },
  },
  {
    label: 'IntercomAccessTokenCredentialsDTO',
    cls: IntercomAccessTokenCredentialsDTO,
    valid: { accessToken: 'A'.repeat(10) },
  },
  {
    label: 'IntercomOAuth2CredentialsDTO',
    cls: IntercomOAuth2CredentialsDTO,
    valid: { accessToken: 'A'.repeat(10) },
  },
  {
    label: 'LinearApiKeyCredentialsDTO',
    cls: LinearApiKeyCredentialsDTO,
    valid: { apiKey: 'lin_api_' + 'A'.repeat(15) },
  },
  {
    label: 'LinearOAuth2CredentialsDTO',
    cls: LinearOAuth2CredentialsDTO,
    valid: { accessToken: 'A'.repeat(10), refreshToken: 'B'.repeat(10) },
  },
  {
    label: 'RedisConnectionCredentialsDTO',
    cls: RedisConnectionCredentialsDTO,
    valid: { host: 'redis.example.com', port: 6379, db: 0, ssl: false },
  },
  {
    label: 'RabbitMqUserpassCredentialsDTO',
    cls: RabbitMqUserpassCredentialsDTO,
    valid: {
      host: 'rabbitmq.example.com',
      port: 5672,
      username: 'guest',
      password: 'guest-password',
      vhost: '/',
      ssl: false,
    },
  },
  {
    label: 'QuickbooksOAuth2CredentialsDTO',
    cls: QuickbooksOAuth2CredentialsDTO,
    valid: { realmId: '1234567890', accessToken: 'A'.repeat(20), refreshToken: 'B'.repeat(20) },
  },
  {
    label: 'XeroOAuth2CredentialsDTO',
    cls: XeroOAuth2CredentialsDTO,
    valid: { tenantId: 'b1234567-89ab-cdef-0123-456789abcdef', accessToken: 'A'.repeat(20), refreshToken: 'B'.repeat(20) },
  },
  {
    label: 'ZoomOAuth2CredentialsDTO',
    cls: ZoomOAuth2CredentialsDTO,
    valid: {
      userId: 'AbCdEfGh12IjKlMnOpQrSt',
      accountId: 'ABCDE12345',
      accessToken: 'A'.repeat(20),
      refreshToken: 'B'.repeat(20),
    },
  },
  {
    label: 'LinkedinOAuth2CredentialsDTO',
    cls: LinkedinOAuth2CredentialsDTO,
    valid: { personId: 'abc123XYZ', accessToken: 'A'.repeat(20) },
  },
  {
    label: 'PaypalOAuth2CredentialsDTO',
    cls: PaypalOAuth2CredentialsDTO,
    valid: { environment: PaypalEnvironmentENUM.SANDBOX, clientId: 'A'.repeat(20), clientSecret: 'B'.repeat(20) },
  },
  {
    label: 'MarketoOAuth2CredentialsDTO',
    cls: MarketoOAuth2CredentialsDTO,
    valid: { munchkinId: '123-ABC-456', clientId: 'a'.repeat(20), clientSecret: 'b'.repeat(20) },
  },
  {
    label: 'RingcentralOAuth2CredentialsDTO',
    cls: RingcentralOAuth2CredentialsDTO,
    valid: {
      environment: RingcentralEnvironmentENUM.PRODUCTION,
      accessToken: 'A'.repeat(10),
      refreshToken: 'B'.repeat(10),
      accountId: '400123456',
      extensionId: '400123789',
    },
  },
  {
    label: 'PinterestOAuth2CredentialsDTO',
    cls: PinterestOAuth2CredentialsDTO,
    valid: { username: 'my_pinterest_account', accessToken: 'A'.repeat(10), refreshToken: 'B'.repeat(10) },
  },
  {
    label: 'SfmcOAuth2CredentialsDTO',
    cls: SfmcOAuth2CredentialsDTO,
    valid: {
      subdomain: 'mc0123456789',
      clientId: 'a1b2c3d4e5f6g7h8i9j0klmno',
      clientSecret: 'AbCdEfGhIjKlMnOpQrStUvWxYz0123456789',
    },
  },
  {
    label: 'PaylocityOAuth2CredentialsDTO',
    cls: PaylocityOAuth2CredentialsDTO,
    valid: { companyId: '123456', clientId: 'abc123clientid', clientSecret: 'super-secret-client-secret-value' },
  },
  {
    label: 'CventOAuth2CredentialsDTO',
    cls: CventOAuth2CredentialsDTO,
    valid: { clientId: 'abc123clientid', clientSecret: 'super-secret-client-secret-value' },
  },
  {
    label: 'CoupaOAuth2CredentialsDTO',
    cls: CoupaOAuth2CredentialsDTO,
    valid: { instanceName: 'acme', clientId: 'abc123-coupa-client-id', clientSecret: 'super-secret-client-secret-value' },
  },
  {
    label: 'AzureCosmosKeyCredentialsDTO',
    cls: AzureCosmosKeyCredentialsDTO,
    valid: {
      endpoint: 'https://myaccount.documents.azure.com:443/',
      key: 'C2y6yDjf5/R+ob0N8A7Cgv30VRDJIWEHLM+4QDU5DE2nQ9nDuVTqobD4b8mGGyPMbIZnqyMsEcaGQy67XIw/Jw==',
    },
  },
  {
    label: 'MongoDbConnectionStringCredentialsDTO',
    cls: MongoDbConnectionStringCredentialsDTO,
    valid: { connectionString: 'mongodb+srv://user:pass@cluster.mongodb.net/mydb' },
  },
  {
    label: 'WoocommerceApiKeyCredentialsDTO',
    cls: WoocommerceApiKeyCredentialsDTO,
    valid: { storeUrl: 'https://mystore.com', consumerKey: 'ck_abc123', consumerSecret: 'cs_abc123' },
  },
  {
    label: 'DomoOAuth2CredentialsDTO',
    cls: DomoOAuth2CredentialsDTO,
    valid: { clientId: 'abc123-client-id', clientSecret: 'super-secret-client-secret-value' },
  },
  {
    label: 'SugarcrmOAuth2CredentialsDTO',
    cls: SugarcrmOAuth2CredentialsDTO,
    valid: { instanceUrl: 'https://acme.sugarondemand.com', username: 'admin', password: 'secret123' },
  },
  {
    label: 'ZoominfoPkiCredentialsDTO',
    cls: ZoominfoPkiCredentialsDTO,
    valid: { username: 'user@example.com', clientId: 'my-client-id', privateKey: PEM_KEY },
  },
  {
    label: 'AnaplanBasicCredentialsDTO',
    cls: AnaplanBasicCredentialsDTO,
    valid: { username: 'user@company.com', password: 'MyAnaplanPassword123!' },
  },
  {
    label: 'LdapBindCredentialsDTO',
    cls: LdapBindCredentialsDTO,
    valid: {
      url: 'ldaps://ldap.jumpcloud.com:636',
      bindDN: 'uid=svc,ou=Users,o=abc123,dc=jumpcloud,dc=com',
      bindPassword: 'sup3r-s3cr3t',
    },
  },
  {
    label: 'AdrollOAuth2CredentialsDTO',
    cls: AdrollOAuth2CredentialsDTO,
    valid: { accessToken: 'A'.repeat(20), refreshToken: 'B'.repeat(20) },
  },
  {
    label: 'OneloginOAuth2CredentialsDTO',
    cls: OneloginOAuth2CredentialsDTO,
    valid: {
      subdomain: 'acme',
      clientId: 'abc123def456-0000-0000-0000-0000000000aa',
      clientSecret: 'super-secret-client-secret-value',
    },
  },
];

describe('Credential DTO smoke sweep (DTO-TEST-008)', () => {
  for (const { label, cls, valid, noRequiredFields, noDecoratorsAtAll } of CASES) {
    const validateOpts = noDecoratorsAtAll ? { forbidUnknownValues: false } : undefined;

    describe(label, () => {
      it('a minimal valid fixture passes validate() with 0 errors', async () => {
        const instance = plainToInstance(cls, valid);
        expect(await errorCount(instance, validateOpts)).toBe(0);
      });

      if (noRequiredFields) {
        it('an empty {} instance ALSO passes (DTO has zero required fields)', async () => {
          const instance = plainToInstance(cls, {});
          expect(await errorCount(instance, validateOpts)).toBe(0);
        });
      } else {
        it('an empty {} instance fails validate() with at least one error', async () => {
          const instance = plainToInstance(cls, {});
          expect(await errorCount(instance, validateOpts)).toBeGreaterThan(0);
        });
      }
    });
  }
});

it.each([['kineticflux', 0], ['my_app-2', 0], ['', 0], ['a'.repeat(127), 0], ['a'.repeat(128), 1], ['kinetic flux', 1], ['a/b', 1]])('SugarCRM: the platform "%s" has %i errors', async (platform, errors) => {
  const credentials = plainToInstance(SugarcrmOAuth2CredentialsDTO, { instanceUrl: 'https://acme.sugarondemand.com', username: 'admin', password: 'p', platform });
  expect(await errorCount(credentials, undefined)).toBe(errors);
});

// ── Coverage completeness ─────────────────────────────────────────────────────

describe('Credential DTO smoke sweep — barrel coverage completeness', () => {
  it('every *CredentialsDTO class exported by the barrel has a CASES entry', () => {
    const covered = new Set<AnyCredentialCtor>(CASES.map((c) => c.cls));

    const exportedCredentialClasses = Object.entries(CredentialsBarrel).filter(
      ([name, value]) => typeof value === 'function' && name.endsWith('CredentialsDTO'),
    );

    // Sanity check on the sweep itself: fail loudly (rather than silently
    // passing on an empty list) if the barrel import shape ever changes.
    expect(exportedCredentialClasses.length).toBeGreaterThan(0);

    const missing = exportedCredentialClasses
      .filter(([, value]) => !covered.has(value as AnyCredentialCtor))
      .map(([name]) => name);

    expect(missing).toEqual([]);
  });
});
