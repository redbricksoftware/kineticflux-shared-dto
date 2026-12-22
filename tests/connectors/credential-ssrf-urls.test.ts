/**
 * TDD: SSRF URL validation for connector credential DTOs.
 *
 * For each DTO that has a user-supplied URL field, this test asserts:
 *   - private-IP / loopback / IMDS URLs are REJECTED by class-validator
 *   - a normal public URL is ACCEPTED
 *
 * Audit ref: 2026-05-29-shared-dto-findings.md HIGH-6 / M5
 */
import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { WoocommerceApiKeyCredentialsDTO } from '../../src/connectors/credentials/woocommerce-api-key-credentials.dto.js';
import { DatabricksPatCredentialsDTO } from '../../src/connectors/credentials/databricks-pat-credentials.dto.js';
import { AwsAccessKeyCredentialsDTO } from '../../src/connectors/credentials/aws-access-key-credentials.dto.js';
import { SalesforceClientCredentialsDTO } from '../../src/connectors/credentials/salesforce-client-credentials.dto.js';
import { SugarcrmOAuth2CredentialsDTO } from '../../src/connectors/credentials/sugarcrm-oauth2-credentials.dto.js';
import { DiscordWebhookCredentialsDTO } from '../../src/connectors/credentials/discord-webhook-credentials.dto.js';
import { LdapBindCredentialsDTO } from '../../src/connectors/credentials/ldap-bind-credentials.dto.js';
import { GenericHttpOAuth2ClientCredentialsCredentialsDTO } from '../../src/connectors/credentials/generic-http-oauth2-client-credentials.dto.js';
import { AdpMTLSOAuth2CredentialsDTO } from '../../src/connectors/credentials/adp-mtls-oauth2-credentials.dto.js';
import { S3CredentialsDTO } from '../../src/connectors/credentials/s3-credentials.dto.js';
import { OllamaCredentialsDTO } from '../../src/connectors/credentials/ollama-credentials.dto.js';
import { MicrosoftOAuth2CredentialsDTO } from '../../src/connectors/credentials/microsoft-oauth2-credentials.dto.js';
import { AzureCosmosKeyCredentialsDTO } from '../../src/connectors/credentials/azure-cosmos-key-credentials.dto.js';
import { MongoDbConnectionStringCredentialsDTO } from '../../src/connectors/credentials/mongodb-connection-string-credentials.dto.js';

async function fieldErrors(instance: object): Promise<number> {
  const errs = await validate(instance);
  return errs.reduce((n, e) => n + Object.keys(e.constraints ?? {}).length, 0);
}

// ── WoocommerceApiKeyCredentialsDTO.storeUrl ──────────────────────────────────

describe('WoocommerceApiKeyCredentialsDTO.storeUrl — SSRF guard', () => {
  const base = { consumerKey: 'ck_abc123', consumerSecret: 'cs_abc123' };

  it('rejects a private-IP URL (RFC-1918)', async () => {
    const inst = plainToInstance(WoocommerceApiKeyCredentialsDTO, {
      ...base,
      storeUrl: 'https://10.0.0.1/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects IMDS URL', async () => {
    const inst = plainToInstance(WoocommerceApiKeyCredentialsDTO, {
      ...base,
      storeUrl: 'https://169.254.169.254/latest/meta-data',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects loopback URL', async () => {
    const inst = plainToInstance(WoocommerceApiKeyCredentialsDTO, {
      ...base,
      storeUrl: 'https://127.0.0.1/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a normal public store URL', async () => {
    const inst = plainToInstance(WoocommerceApiKeyCredentialsDTO, {
      ...base,
      storeUrl: 'https://mystore.com',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('rejects a storeUrl exceeding 2048 chars', async () => {
    const longPath = 'a'.repeat(2050);
    const inst = plainToInstance(WoocommerceApiKeyCredentialsDTO, {
      ...base,
      storeUrl: `https://mystore.com/${longPath}`,
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });
});

// ── DatabricksPatCredentialsDTO.host ──────────────────────────────────────────

describe('DatabricksPatCredentialsDTO.host — SSRF guard', () => {
  const base = {
    token: 'dapi0123456789abcdef0123456789abcdef',
    httpPath: '/sql/1.0/warehouses/abc123',
  };

  it('rejects a private-IP host', async () => {
    const inst = plainToInstance(DatabricksPatCredentialsDTO, {
      ...base,
      host: '192.168.1.5',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects the IMDS address', async () => {
    const inst = plainToInstance(DatabricksPatCredentialsDTO, {
      ...base,
      host: '169.254.169.254',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects loopback URL', async () => {
    const inst = plainToInstance(DatabricksPatCredentialsDTO, {
      ...base,
      host: '127.0.0.1',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  // shared-dto-004-01: the form, svc's SSRF guard and the runner all take a BARE
  // hostname and add the scheme themselves.
  it.each(['adb-1234567890123456.7.azuredatabricks.net', 'dbc-a1b2345c-d6e7.cloud.databricks.com', 'acme.gcp.databricks.com', 'ADB-1.7.AzureDatabricks.net'])('accepts the bare workspace hostname %s', async (host) => {
    expect(await fieldErrors(plainToInstance(DatabricksPatCredentialsDTO, { ...base, host }))).toBe(0);
  });

  it.each([
    'https://adb-1234567890123456.7.azuredatabricks.net',
    'adb-1.7.azuredatabricks.net/',
    'adb-1.7.azuredatabricks.net:443',
    'user@adb-1.7.azuredatabricks.net',
    'adb-1.7.azuredatabricks.net?x=1',
    ' adb-1.7.azuredatabricks.net',
    'adb-1.7.azuredatabricks.net\n',
    'localhost',
    'foo.localhost',
    'intranet',
    '2130706433',
    '0x7f.0.0.1',
    '[::1]',
    '::1',
    '',
  ])('rejects %j, which no consumer can turn into a public host', async (host) => {
    expect(await fieldErrors(plainToInstance(DatabricksPatCredentialsDTO, { ...base, host }))).toBeGreaterThan(0);
  });

  it('rejects a host exceeding the DNS length limits', async () => {
    const longLabel = 'a'.repeat(510);
    const inst = plainToInstance(DatabricksPatCredentialsDTO, {
      ...base,
      host: `${longLabel}.azuredatabricks.net`,
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });
});

// ── AwsAccessKeyCredentialsDTO.queueUrl ───────────────────────────────────────

describe('AwsAccessKeyCredentialsDTO.queueUrl — SSRF guard', () => {
  const base = {
    accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
    secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
    region: 'us-east-1',
  };

  it('rejects a private-IP queue URL', async () => {
    const inst = plainToInstance(AwsAccessKeyCredentialsDTO, {
      ...base,
      queueUrl: 'https://10.0.0.1/queue',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects IMDS URL', async () => {
    const inst = plainToInstance(AwsAccessKeyCredentialsDTO, {
      ...base,
      queueUrl: 'https://169.254.169.254/latest',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects loopback URL', async () => {
    const inst = plainToInstance(AwsAccessKeyCredentialsDTO, {
      ...base,
      queueUrl: 'https://127.0.0.1/queue',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a valid SQS queue URL', async () => {
    const inst = plainToInstance(AwsAccessKeyCredentialsDTO, {
      ...base,
      queueUrl: 'https://sqs.us-east-1.amazonaws.com/123456789012/my-queue',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('rejects a queueUrl exceeding 1024 chars', async () => {
    const longName = 'q'.repeat(1020);
    const inst = plainToInstance(AwsAccessKeyCredentialsDTO, {
      ...base,
      queueUrl: `https://sqs.us-east-1.amazonaws.com/123456789012/${longName}`,
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });
});

// ── SalesforceClientCredentialsDTO.myDomainUrl ────────────────────────────────

describe('SalesforceClientCredentialsDTO.myDomainUrl — SSRF guard', () => {
  const base = {
    consumerKey: '3MVG9abcdefghijklmnopqrstuvwxyzKEY',
    consumerSecret: 'ABCDEF0123456789',
  };

  it('rejects a private-IP myDomainUrl', async () => {
    const inst = plainToInstance(SalesforceClientCredentialsDTO, {
      ...base,
      myDomainUrl: 'https://10.0.0.1/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects IMDS URL', async () => {
    const inst = plainToInstance(SalesforceClientCredentialsDTO, {
      ...base,
      myDomainUrl: 'https://169.254.169.254/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects loopback URL', async () => {
    const inst = plainToInstance(SalesforceClientCredentialsDTO, {
      ...base,
      myDomainUrl: 'https://127.0.0.1/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts the standard Salesforce My Domain URL', async () => {
    const inst = plainToInstance(SalesforceClientCredentialsDTO, {
      ...base,
      myDomainUrl: 'https://acme.my.salesforce.com',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('rejects a myDomainUrl longer than 2048 chars (shared-dto-4)', async () => {
    const inst = plainToInstance(SalesforceClientCredentialsDTO, {
      ...base,
      // valid public https URL whose total length exceeds the 2048 cap
      myDomainUrl: 'https://acme.my.salesforce.com/' + 'a'.repeat(2049),
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });
});

// ── SugarcrmOAuth2CredentialsDTO.instanceUrl ──────────────────────────────────

describe('SugarcrmOAuth2CredentialsDTO.instanceUrl — SSRF guard', () => {
  const base = {
    username: 'admin',
    password: 'secret123',
  };

  it('rejects a private-IP instance URL', async () => {
    const inst = plainToInstance(SugarcrmOAuth2CredentialsDTO, {
      ...base,
      instanceUrl: 'https://10.0.0.1/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects IMDS URL', async () => {
    const inst = plainToInstance(SugarcrmOAuth2CredentialsDTO, {
      ...base,
      instanceUrl: 'https://169.254.169.254/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects loopback URL', async () => {
    const inst = plainToInstance(SugarcrmOAuth2CredentialsDTO, {
      ...base,
      instanceUrl: 'https://127.0.0.1/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a SugarCloud instance URL', async () => {
    const inst = plainToInstance(SugarcrmOAuth2CredentialsDTO, {
      ...base,
      instanceUrl: 'https://acme.sugarondemand.com',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── DiscordWebhookCredentialsDTO.webhookUrl ───────────────────────────────────

describe('DiscordWebhookCredentialsDTO.webhookUrl — SSRF guard', () => {
  it('rejects a private-IP webhook URL', async () => {
    const inst = plainToInstance(DiscordWebhookCredentialsDTO, {
      webhookUrl: 'https://10.0.0.1/api/webhooks/123456/sometoken',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects IMDS URL', async () => {
    const inst = plainToInstance(DiscordWebhookCredentialsDTO, {
      webhookUrl: 'https://169.254.169.254/api/webhooks/123/tok',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a valid Discord webhook URL', async () => {
    const inst = plainToInstance(DiscordWebhookCredentialsDTO, {
      webhookUrl:
        'https://discord.com/api/webhooks/123456789012345678/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── LdapBindCredentialsDTO.url ────────────────────────────────────────────────

describe('LdapBindCredentialsDTO.url — SSRF guard', () => {
  const base = {
    bindDN: 'uid=svc,ou=Users,o=abc123,dc=jumpcloud,dc=com',
    bindPassword: 'sup3r-s3cr3t',
  };

  it('rejects a private-IP LDAP URL', async () => {
    const inst = plainToInstance(LdapBindCredentialsDTO, {
      ...base,
      url: 'ldaps://10.0.0.1:636',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects a private-IP IMDS (plain ldap scheme) URL', async () => {
    const inst = plainToInstance(LdapBindCredentialsDTO, {
      ...base,
      url: 'ldap://169.254.169.254:389',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects loopback LDAP URL', async () => {
    const inst = plainToInstance(LdapBindCredentialsDTO, {
      ...base,
      url: 'ldap://127.0.0.1:389',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a valid public LDAPS endpoint', async () => {
    const inst = plainToInstance(LdapBindCredentialsDTO, {
      ...base,
      url: 'ldaps://ldap.jumpcloud.com:636',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('rejects https:// for an LDAP URL field (wrong protocol)', async () => {
    const inst = plainToInstance(LdapBindCredentialsDTO, {
      ...base,
      url: 'https://ldap.example.com:636',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects a url longer than 2048 chars (shared-dto-4)', async () => {
    const inst = plainToInstance(LdapBindCredentialsDTO, {
      ...base,
      // valid public ldaps URL whose total length exceeds the 2048 cap
      url: 'ldaps://ldap.jumpcloud.com:636/' + 'a'.repeat(2049),
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });
});

// ── DTO-TEST-014/015: the 5 previously-untested @IsPublicUrl-guarded DTOs ─────

// ── GenericHttpOAuth2ClientCredentialsCredentialsDTO.tokenUrl ─────────────────

describe('GenericHttpOAuth2ClientCredentialsCredentialsDTO.tokenUrl — SSRF guard', () => {
  const base = { clientId: 'my-app-client-id', clientSecret: 'my-app-client-secret' };

  it('rejects a private-IP token URL', async () => {
    const inst = plainToInstance(GenericHttpOAuth2ClientCredentialsCredentialsDTO, {
      ...base,
      tokenUrl: 'https://10.0.0.1/oauth/token',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects IMDS URL', async () => {
    const inst = plainToInstance(GenericHttpOAuth2ClientCredentialsCredentialsDTO, {
      ...base,
      tokenUrl: 'https://169.254.169.254/latest/meta-data',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects loopback URL', async () => {
    const inst = plainToInstance(GenericHttpOAuth2ClientCredentialsCredentialsDTO, {
      ...base,
      tokenUrl: 'https://127.0.0.1/oauth/token',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a public token URL', async () => {
    const inst = plainToInstance(GenericHttpOAuth2ClientCredentialsCredentialsDTO, {
      ...base,
      tokenUrl: 'https://auth.example.com/oauth/token',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── AdpMTLSOAuth2CredentialsDTO.tokenUrl ──────────────────────────────────────

describe('AdpMTLSOAuth2CredentialsDTO.tokenUrl — SSRF guard', () => {
  const base = {
    clientId: 'adp-client-id',
    clientSecret: 'adp-client-secret',
    certificatePem: '-----BEGIN CERTIFICATE-----\n' + 'M'.repeat(120) + '\n-----END CERTIFICATE-----',
    privateKeyPem: '-----BEGIN PRIVATE KEY-----\n' + 'M'.repeat(120) + '\n-----END PRIVATE KEY-----',
  };

  it('rejects a private-IP token URL', async () => {
    const inst = plainToInstance(AdpMTLSOAuth2CredentialsDTO, {
      ...base,
      tokenUrl: 'https://10.0.0.1/auth/oauth/v2/token',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects IMDS URL', async () => {
    const inst = plainToInstance(AdpMTLSOAuth2CredentialsDTO, {
      ...base,
      tokenUrl: 'https://169.254.169.254/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects loopback URL', async () => {
    const inst = plainToInstance(AdpMTLSOAuth2CredentialsDTO, {
      ...base,
      tokenUrl: 'https://127.0.0.1/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts the default ADP token URL', async () => {
    const inst = plainToInstance(AdpMTLSOAuth2CredentialsDTO, {
      ...base,
      tokenUrl: 'https://accounts.adp.com/auth/oauth/v2/token',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('accepts an instance with tokenUrl omitted (optional field)', async () => {
    const inst = plainToInstance(AdpMTLSOAuth2CredentialsDTO, { ...base });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── S3CredentialsDTO.endpoint ──────────────────────────────────────────────────

describe('S3CredentialsDTO.endpoint — SSRF guard', () => {
  const base = {
    accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
    secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
    region: 'us-east-1',
    bucket: 'my-data',
  };

  it('rejects a private-IP custom endpoint', async () => {
    const inst = plainToInstance(S3CredentialsDTO, {
      ...base,
      endpoint: 'https://10.0.0.1/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects IMDS URL', async () => {
    const inst = plainToInstance(S3CredentialsDTO, {
      ...base,
      endpoint: 'https://169.254.169.254/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects loopback URL', async () => {
    const inst = plainToInstance(S3CredentialsDTO, {
      ...base,
      endpoint: 'https://127.0.0.1/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a public Minio/R2-style custom endpoint', async () => {
    const inst = plainToInstance(S3CredentialsDTO, {
      ...base,
      endpoint: 'https://minio.example.com',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('accepts an instance with endpoint omitted (optional field)', async () => {
    const inst = plainToInstance(S3CredentialsDTO, { ...base });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── OllamaCredentialsDTO.baseUrl (the ONE http-allowed DTO) ───────────────────

describe('OllamaCredentialsDTO.baseUrl — SSRF guard (http allowed)', () => {
  it('rejects a private-IP baseUrl over http', async () => {
    const inst = plainToInstance(OllamaCredentialsDTO, {
      baseUrl: 'http://10.0.0.1:11434',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects IMDS URL over http', async () => {
    const inst = plainToInstance(OllamaCredentialsDTO, {
      baseUrl: 'http://169.254.169.254:11434',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects loopback over http', async () => {
    const inst = plainToInstance(OllamaCredentialsDTO, {
      baseUrl: 'http://127.0.0.1:11434',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a public http:// baseUrl (self-hosted, no TLS)', async () => {
    const inst = plainToInstance(OllamaCredentialsDTO, {
      baseUrl: 'http://public.example.com:11434',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('accepts a public https:// baseUrl', async () => {
    const inst = plainToInstance(OllamaCredentialsDTO, {
      baseUrl: 'https://ollama.example.com:11434',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── MicrosoftOAuth2CredentialsDTO.dataverseUrl ────────────────────────────────

describe('MicrosoftOAuth2CredentialsDTO.dataverseUrl — SSRF guard', () => {
  const base = {
    tenantId: 'aaaabbbb-cccc-4ddd-8eee-ffff01234567',
    clientId: '11112222-3333-4444-8555-666677778888',
    clientSecret: 'my-client-secret',
    accessToken: 'access-token-value',
    refreshToken: 'refresh-token-value',
  };

  it('rejects a private-IP dataverseUrl', async () => {
    const inst = plainToInstance(MicrosoftOAuth2CredentialsDTO, {
      ...base,
      dataverseUrl: 'https://10.0.0.1/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects IMDS URL', async () => {
    const inst = plainToInstance(MicrosoftOAuth2CredentialsDTO, {
      ...base,
      dataverseUrl: 'https://169.254.169.254/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects loopback URL', async () => {
    const inst = plainToInstance(MicrosoftOAuth2CredentialsDTO, {
      ...base,
      dataverseUrl: 'https://127.0.0.1/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a valid Dataverse environment URL', async () => {
    const inst = plainToInstance(MicrosoftOAuth2CredentialsDTO, {
      ...base,
      dataverseUrl: 'https://yourorg.crm.dynamics.com',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('accepts an instance with dataverseUrl omitted (optional field)', async () => {
    const inst = plainToInstance(MicrosoftOAuth2CredentialsDTO, { ...base });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── AzureCosmosKeyCredentialsDTO.endpoint — DTO-BUG-013 regex-bypass guard ─────

describe('AzureCosmosKeyCredentialsDTO.endpoint — host-suffix bypass', () => {
  const base = {
    key: 'C2y6yDjf5/R+ob0N8A7Cgv30VRDJIWEHLM+4QDU5DE2nQ9nDuVTqobD4b8mGGyPMbIZnqyMsEcaGQy67XIw/Jw==',
  };

  // DTO-BUG-013: the old `.+` account segment also matched `/`, so a URL whose
  // REAL host is attacker-controlled slipped past the "SSRF guard".
  it.each([
    'https://evil.com/.documents.azure.com',
    'https://evil.com/x.documents.azure.com',
    'https://evil.com.documents.azure.com.attacker.test/',
    'https://evil.com:443/.documents.azure.com',
  ])('rejects a host-suffix-bypass endpoint: %s', async (endpoint) => {
    const inst = plainToInstance(AzureCosmosKeyCredentialsDTO, { ...base, endpoint });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it.each([
    'https://myaccount.documents.azure.com:443/',
    'https://my-account.documents.azure.com',
    'https://acct1.documents.azure.com/',
  ])('accepts a legitimate Cosmos account endpoint: %s', async (endpoint) => {
    const inst = plainToInstance(AzureCosmosKeyCredentialsDTO, { ...base, endpoint });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── MongoDbConnectionStringCredentialsDTO.connectionString — DTO-SEC-015 ───────

describe('MongoDbConnectionStringCredentialsDTO.connectionString — SSRF guard', () => {
  it.each([
    'mongodb://user:pass@127.0.0.1:27017/admin',
    'mongodb://user:pass@10.0.0.5:27017/admin',
    'mongodb+srv://user:pass@169.254.169.254/db',
    'mongodb://[::1]:27017/x',
    'mongodb://10.0.0.5:27017,10.0.0.6:27017/db', // any host in the list blocked
    'mongodb://user:pass@2130706433/admin', // decimal-encoded loopback
    'mongodb://user:pass@localhost:27017/admin',
  ])('rejects a private/loopback/IMDS host: %s', async (connectionString) => {
    const inst = plainToInstance(MongoDbConnectionStringCredentialsDTO, { connectionString });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it.each([
    'http://evil.com/', // wrong scheme (scheme allowlist)
    'file:///etc/passwd',
    'gopher://internal/',
    'not-a-uri',
  ])('rejects a non-mongodb scheme: %s', async (connectionString) => {
    const inst = plainToInstance(MongoDbConnectionStringCredentialsDTO, { connectionString });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it.each([
    'mongodb+srv://user:pass@cluster.mongodb.net/mydb',
    'mongodb://user:pass@mongo1.example.com:27017,mongo2.example.com:27017/db?replicaSet=rs0',
    'mongodb://db.example.com:27017/app',
  ])('accepts a public-host mongodb URI: %s', async (connectionString) => {
    const inst = plainToInstance(MongoDbConnectionStringCredentialsDTO, { connectionString });
    expect(await fieldErrors(inst)).toBe(0);
  });
});
