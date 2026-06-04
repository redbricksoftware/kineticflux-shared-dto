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
import { SalesforceUserpassCredentialsDTO } from '../../src/connectors/credentials/salesforce-userpass-credentials.dto.js';
import { SugarcrmOAuth2CredentialsDTO } from '../../src/connectors/credentials/sugarcrm-oauth2-credentials.dto.js';
import { DiscordWebhookCredentialsDTO } from '../../src/connectors/credentials/discord-webhook-credentials.dto.js';
import { LdapBindCredentialsDTO } from '../../src/connectors/credentials/ldap-bind-credentials.dto.js';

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
      host: 'https://192.168.1.5/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects IMDS URL', async () => {
    const inst = plainToInstance(DatabricksPatCredentialsDTO, {
      ...base,
      host: 'https://169.254.169.254/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects loopback URL', async () => {
    const inst = plainToInstance(DatabricksPatCredentialsDTO, {
      ...base,
      host: 'https://127.0.0.1/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a valid Databricks workspace URL', async () => {
    const inst = plainToInstance(DatabricksPatCredentialsDTO, {
      ...base,
      host: 'https://adb-1234567890123456.7.azuredatabricks.net',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('rejects a host exceeding 512 chars', async () => {
    const longLabel = 'a'.repeat(510);
    const inst = plainToInstance(DatabricksPatCredentialsDTO, {
      ...base,
      host: `https://${longLabel}.azuredatabricks.net`,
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

// ── SalesforceUserpassCredentialsDTO.loginUrl ─────────────────────────────────

describe('SalesforceUserpassCredentialsDTO.loginUrl — SSRF guard', () => {
  const base = {
    username: 'test@example.com',
    password: 'hunter2',
    securityToken: 'AbCdEfGhIjKlMnOp',
  };

  it('rejects a private-IP login URL', async () => {
    const inst = plainToInstance(SalesforceUserpassCredentialsDTO, {
      ...base,
      loginUrl: 'https://10.0.0.1/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects IMDS URL', async () => {
    const inst = plainToInstance(SalesforceUserpassCredentialsDTO, {
      ...base,
      loginUrl: 'https://169.254.169.254/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects loopback URL', async () => {
    const inst = plainToInstance(SalesforceUserpassCredentialsDTO, {
      ...base,
      loginUrl: 'https://127.0.0.1/',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts the standard Salesforce login URL', async () => {
    const inst = plainToInstance(SalesforceUserpassCredentialsDTO, {
      ...base,
      loginUrl: 'https://login.salesforce.com',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('rejects a loginUrl longer than 2048 chars (shared-dto-4)', async () => {
    const inst = plainToInstance(SalesforceUserpassCredentialsDTO, {
      ...base,
      // valid public https URL whose total length exceeds the 2048 cap
      loginUrl: 'https://login.salesforce.com/' + 'a'.repeat(2049),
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
