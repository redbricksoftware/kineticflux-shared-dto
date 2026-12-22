/**
 * TDD: Format validators (L7) for connector credential DTO fields.
 *
 * Audit ref: 2026-05-29-shared-dto-findings.md LOW-7
 *
 * Covers:
 *   - AzureBlobCredentialsDTO.accountName — lowercase alphanumeric 3-24
 *   - ZoominfoPkiCredentialsDTO.username  — email format
 *   - PostgresCredentialsDTO.port         — digit-only string
 *   - MysqlCredentialsDTO.port            — digit-only string
 *   - MssqlCredentialsDTO.port            — digit-only string
 *   - SftpCredentialsDTO.host             — hostname/IPv4 format (already present — regression guard)
 *   - host-bearing credential DTOs        — private/loopback hosts SAVE cleanly (CONNSAVE-SSRF)
 *   - DatabricksPatCredentialsDTO.token   — dapi<32+ hex> format (DTO-TEST-012/013)
 *   - AdpMTLSOAuth2CredentialsDTO.certificatePem/privateKeyPem — PEM guards (DTO-TEST-007)
 *   - S3CredentialsDTO.accessKeyId        — charset + endpoint-aware length (DTO-BUG-013/DTO-TEST-006)
 */
import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { AzureBlobCredentialsDTO } from '../../src/connectors/credentials/azure-blob-credentials.dto.js';
import { ZoominfoPkiCredentialsDTO } from '../../src/connectors/credentials/zoominfo-pki-credentials.dto.js';
import { PostgresCredentialsDTO } from '../../src/connectors/credentials/postgres-credentials.dto.js';
import { MysqlCredentialsDTO } from '../../src/connectors/credentials/mysql-credentials.dto.js';
import { MssqlCredentialsDTO } from '../../src/connectors/credentials/mssql-credentials.dto.js';
import { SftpCredentialsDTO } from '../../src/connectors/credentials/sftp-credentials.dto.js';
import { SnowflakeKeypairCredentialsDTO } from '../../src/connectors/credentials/snowflake-keypair-credentials.dto.js';
import { GitHubAppCredentialsDTO } from '../../src/connectors/credentials/github-app-credentials.dto.js';
import { DatabricksPatCredentialsDTO } from '../../src/connectors/credentials/databricks-pat-credentials.dto.js';
import { AdpMTLSOAuth2CredentialsDTO } from '../../src/connectors/credentials/adp-mtls-oauth2-credentials.dto.js';
import { SfmcOAuth2CredentialsDTO } from '../../src/connectors/credentials/sfmc-oauth2-credentials.dto.js';
import { S3CredentialsDTO } from '../../src/connectors/credentials/s3-credentials.dto.js';
import { SmtpCredentialsDTO } from '../../src/connectors/credentials/smtp-credentials.dto.js';
import { RabbitMqUserpassCredentialsDTO } from '../../src/connectors/credentials/rabbitmq-userpass-credentials.dto.js';
import { RedisConnectionCredentialsDTO } from '../../src/connectors/credentials/redis-connection-credentials.dto.js';

async function fieldErrors(instance: object): Promise<number> {
  const errs = await validate(instance);
  return errs.reduce((n, e) => n + Object.keys(e.constraints ?? {}).length, 0);
}

// ── AzureBlobCredentialsDTO.accountName ───────────────────────────────────────

describe('AzureBlobCredentialsDTO.accountName — Azure naming rules', () => {
  const base = { accountKey: 'EXAMPLE_BASE64_KEY_88_CHARS_LONG=' };

  it('rejects an accountName with uppercase letters', async () => {
    const inst = plainToInstance(AzureBlobCredentialsDTO, {
      ...base,
      accountName: 'MyStorage',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects an accountName with hyphens', async () => {
    const inst = plainToInstance(AzureBlobCredentialsDTO, {
      ...base,
      accountName: 'my-storage',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects an accountName shorter than 3 chars', async () => {
    const inst = plainToInstance(AzureBlobCredentialsDTO, {
      ...base,
      accountName: 'ab',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects an accountName longer than 24 chars', async () => {
    const inst = plainToInstance(AzureBlobCredentialsDTO, {
      ...base,
      accountName: 'a'.repeat(25),
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a valid lowercase alphanumeric accountName', async () => {
    const inst = plainToInstance(AzureBlobCredentialsDTO, {
      ...base,
      accountName: 'mykineticfluxstorage',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── ZoominfoPkiCredentialsDTO.username — email format ─────────────────────────

describe('ZoominfoPkiCredentialsDTO.username — email format', () => {
  const base = {
    clientId: 'my-client-id',
    privateKey: '-----BEGIN PRIVATE KEY-----\n' + 'M'.repeat(100) + '\n-----END PRIVATE KEY-----',
  };

  it('rejects a non-email username', async () => {
    const inst = plainToInstance(ZoominfoPkiCredentialsDTO, {
      ...base,
      username: 'notanemail',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects a username without a TLD', async () => {
    const inst = plainToInstance(ZoominfoPkiCredentialsDTO, {
      ...base,
      username: 'user@nodomain',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a valid email as username', async () => {
    const inst = plainToInstance(ZoominfoPkiCredentialsDTO, {
      ...base,
      username: 'user@example.com',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── PostgresCredentialsDTO.port — digit-only string ───────────────────────────

describe('PostgresCredentialsDTO.port — digit-only string', () => {
  const base = {
    host: 'db.example.com',
    database: 'production',
    username: 'app_user',
    password: 'super-secret-password',
    ssl: 'require',
  };

  it('rejects a port with non-digit characters', async () => {
    const inst = plainToInstance(PostgresCredentialsDTO, {
      ...base,
      port: 'abc',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects a port with embedded spaces', async () => {
    const inst = plainToInstance(PostgresCredentialsDTO, {
      ...base,
      port: '54 32',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a valid numeric port string', async () => {
    const inst = plainToInstance(PostgresCredentialsDTO, {
      ...base,
      port: '5432',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it.each(['0', '00000', '65536', '99999'])(
    'rejects out-of-range port %s (shared-dto-2)',
    async (port) => {
      const inst = plainToInstance(PostgresCredentialsDTO, { ...base, port });
      expect(await fieldErrors(inst)).toBeGreaterThan(0);
    },
  );

  it.each(['1', '65535'])(
    'accepts boundary port %s (shared-dto-2)',
    async (port) => {
      const inst = plainToInstance(PostgresCredentialsDTO, { ...base, port });
      expect(await fieldErrors(inst)).toBe(0);
    },
  );
});

// ── MysqlCredentialsDTO.port — digit-only string ──────────────────────────────

describe('MysqlCredentialsDTO.port — digit-only string', () => {
  const base = {
    host: 'db.example.com',
    database: 'production',
    username: 'app_user',
    password: 'super-secret-password',
    ssl: 'require',
  };

  it('rejects a port with non-digit characters', async () => {
    const inst = plainToInstance(MysqlCredentialsDTO, {
      ...base,
      port: '33O6',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a valid numeric port string', async () => {
    const inst = plainToInstance(MysqlCredentialsDTO, {
      ...base,
      port: '3306',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it.each(['0', '00000', '65536', '99999'])(
    'rejects out-of-range port %s (shared-dto-2)',
    async (port) => {
      const inst = plainToInstance(MysqlCredentialsDTO, { ...base, port });
      expect(await fieldErrors(inst)).toBeGreaterThan(0);
    },
  );

  it.each(['1', '65535'])(
    'accepts boundary port %s (shared-dto-2)',
    async (port) => {
      const inst = plainToInstance(MysqlCredentialsDTO, { ...base, port });
      expect(await fieldErrors(inst)).toBe(0);
    },
  );
});

// ── MssqlCredentialsDTO.port — digit-only string ──────────────────────────────

describe('MssqlCredentialsDTO.port — digit-only string', () => {
  const base = {
    server: 'sql.example.com',
    database: 'production',
    username: 'app_user',
    password: 'super-secret-password',
    encrypt: 'true',
  };

  it('rejects a port with non-digit characters', async () => {
    const inst = plainToInstance(MssqlCredentialsDTO, {
      ...base,
      port: '14x3',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a valid numeric port string', async () => {
    const inst = plainToInstance(MssqlCredentialsDTO, {
      ...base,
      port: '1433',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it.each(['0', '00000', '65536', '99999'])(
    'rejects out-of-range port %s (shared-dto-2)',
    async (port) => {
      const inst = plainToInstance(MssqlCredentialsDTO, { ...base, port });
      expect(await fieldErrors(inst)).toBeGreaterThan(0);
    },
  );

  it.each(['1', '65535'])(
    'accepts boundary port %s (shared-dto-2)',
    async (port) => {
      const inst = plainToInstance(MssqlCredentialsDTO, { ...base, port });
      expect(await fieldErrors(inst)).toBe(0);
    },
  );
});

// ── SftpCredentialsDTO.host — hostname format + SSRF guard ────────────────────

describe('SftpCredentialsDTO.host — hostname format (SSRF enforced at egress, not here)', () => {
  const base = {
    username: 'svc_kineticflux',
    authMode: 'password' as const,
    password: 'supersecret',
  };

  it('rejects a host with spaces', async () => {
    const inst = plainToInstance(SftpCredentialsDTO, {
      ...base,
      host: 'sftp server.example.com',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a valid hostname', async () => {
    const inst = plainToInstance(SftpCredentialsDTO, {
      ...base,
      host: 'sftp.partner.example.com',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('accepts a public IPv4 address as host', async () => {
    const inst = plainToInstance(SftpCredentialsDTO, {
      ...base,
      host: '93.184.216.34',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  // CONNSAVE-SSRF (2026-07-25): host publicness is NO LONGER a save-time concern.
  // `@IsPublicHost` (DTO-SEC-005) is removed from all seven host-bearing credential
  // DTOs — SSRF is enforced once, at egress, by svc's CredentialSsrfGuardService
  // dispatched from resolveCredentialsEnvelope (deployed envs strict, dev/test
  // relaxed per isDeployedEnv). Format rules below still block malformed hosts.
  it('accepts an RFC-1918 IPv4 address as host', async () => {
    const inst = plainToInstance(SftpCredentialsDTO, {
      ...base,
      host: '192.168.1.1',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('accepts loopback/IMDS hosts (rejected later, at egress)', async () => {
    for (const host of ['127.0.0.1', '169.254.169.254', 'localhost']) {
      const inst = plainToInstance(SftpCredentialsDTO, { ...base, host });
      expect(await fieldErrors(inst)).toBe(0);
    }
  });
});

// ── CONNSAVE-SSRF: private hosts save cleanly on every host-bearing DTO ────────

describe('CONNSAVE-SSRF: host-bearing credential DTOs accept private/loopback hosts', () => {
  const PRIVATE_HOSTS = ['192.168.1.1', '10.0.0.1', '127.0.0.1', '169.254.169.254', 'localhost'];

  // One valid fixture per DTO, parameterised on the host field. A zero error
  // count proves no save-time host guard survives — reintroducing one here would
  // silently re-break on-prem/LAN connector targets, which egress now owns.
  const cases: ReadonlyArray<[string, new () => object, (host: string) => Record<string, unknown>]> = [
    ['SftpCredentialsDTO.host', SftpCredentialsDTO, (host) => ({ host, username: 'svc', authMode: 'password', password: 'pw' })],
    ['SmtpCredentialsDTO.host', SmtpCredentialsDTO, (host) => ({ host, port: 587, secure: 'true', username: 'apikey', password: 'pw' })],
    ['MysqlCredentialsDTO.host', MysqlCredentialsDTO, (host) => ({ host, port: '3306', database: 'app', username: 'u', password: 'pw', ssl: 'require' })],
    ['PostgresCredentialsDTO.host', PostgresCredentialsDTO, (host) => ({ host, port: '5432', database: 'app', username: 'u', password: 'pw', ssl: 'require' })],
    ['MssqlCredentialsDTO.server', MssqlCredentialsDTO, (host) => ({ server: host, port: '1433', database: 'app', username: 'u', password: 'pw', encrypt: 'true' })],
    ['RabbitMqUserpassCredentialsDTO.host', RabbitMqUserpassCredentialsDTO, (host) => ({ host, port: 5672, username: 'guest', password: 'pw', vhost: '/', ssl: false })],
    ['RedisConnectionCredentialsDTO.host', RedisConnectionCredentialsDTO, (host) => ({ host, port: 6379, db: 0, ssl: false })],
  ];

  it.each(cases)('%s accepts private/loopback hosts', async (_label, dtoClass, build) => {
    for (const host of PRIVATE_HOSTS) {
      const inst = plainToInstance(dtoClass, build(host));
      expect(await fieldErrors(inst)).toBe(0);
    }
  });
});

// ── SnowflakeKeypairCredentialsDTO.privateKey — PEM guard (shared-dto-5) ───────

describe('SnowflakeKeypairCredentialsDTO.privateKey — PEM format guard', () => {
  const base = {
    account: 'acme-us-east-1',
    username: 'KINETICFLUX_SVC',
    database: 'MY_DATABASE',
    warehouse: 'COMPUTE_WH',
    schema: 'PUBLIC',
  };

  it('rejects a base64-only privateKey with no PEM header', async () => {
    const inst = plainToInstance(SnowflakeKeypairCredentialsDTO, {
      ...base,
      privateKey: 'M'.repeat(200),
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a PEM-headed privateKey', async () => {
    const inst = plainToInstance(SnowflakeKeypairCredentialsDTO, {
      ...base,
      privateKey: '-----BEGIN PRIVATE KEY-----\n' + 'M'.repeat(120) + '\n-----END PRIVATE KEY-----',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── GitHubAppCredentialsDTO.privateKey — PEM guard (shared-dto-5) ──────────────

describe('GitHubAppCredentialsDTO.privateKey — PEM format guard', () => {
  const base = {
    appId: '123456',
    installationId: '78901234',
  };

  it('rejects a base64-only privateKey with no PEM header', async () => {
    const inst = plainToInstance(GitHubAppCredentialsDTO, {
      ...base,
      privateKey: 'M'.repeat(200),
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a PEM-headed privateKey', async () => {
    const inst = plainToInstance(GitHubAppCredentialsDTO, {
      ...base,
      privateKey: '-----BEGIN RSA PRIVATE KEY-----\n' + 'M'.repeat(120) + '\n-----END RSA PRIVATE KEY-----',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── DatabricksPatCredentialsDTO.token — dapi<32+ hex> format (DTO-TEST-012/013) ─

describe('DatabricksPatCredentialsDTO.token — Databricks PAT format guard', () => {
  const base = {
    host: 'adb-1234567890123456.7.azuredatabricks.net',
    httpPath: '/sql/1.0/warehouses/abc123def456',
  };

  it('rejects a token missing the dapi prefix', async () => {
    const inst = plainToInstance(DatabricksPatCredentialsDTO, {
      ...base,
      token: 'a'.repeat(32),
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects a dapi token with too-short hex body', async () => {
    const inst = plainToInstance(DatabricksPatCredentialsDTO, {
      ...base,
      token: 'dapi' + 'a'.repeat(20),
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects a dapi token with uppercase hex chars', async () => {
    const inst = plainToInstance(DatabricksPatCredentialsDTO, {
      ...base,
      token: 'dapi' + 'A'.repeat(32),
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a valid dapi token (32 lowercase hex chars)', async () => {
    const inst = plainToInstance(DatabricksPatCredentialsDTO, {
      ...base,
      token: 'dapi' + 'a1b2c3d4e5f6'.repeat(3),
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('accepts an Azure token with its "-<digit>" suffix (shared-dto-004-02)', async () => {
    const token = 'dapi' + 'a1b2c3d4'.repeat(4) + '-2';
    expect(await fieldErrors(plainToInstance(DatabricksPatCredentialsDTO, { ...base, token }))).toBe(0);
  });

  it.each(['-', '-x', '-2-3', '-2 '])('rejects a malformed token suffix %j', async (suffix) => {
    const token = 'dapi' + 'a1b2c3d4'.repeat(4) + suffix;
    expect(await fieldErrors(plainToInstance(DatabricksPatCredentialsDTO, { ...base, token }))).toBeGreaterThan(0);
  });

  it('accepts a valid dapi token longer than 32 hex chars', async () => {
    const inst = plainToInstance(DatabricksPatCredentialsDTO, {
      ...base,
      token: 'dapi' + 'a1b2c3d4e5f6'.repeat(5),
    });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── AdpMTLSOAuth2CredentialsDTO.certificatePem/privateKeyPem — PEM guards (DTO-TEST-007) ──

describe('AdpMTLSOAuth2CredentialsDTO — PEM format guards', () => {
  const base = { clientId: 'adp-client-id', clientSecret: 'adp-client-secret' };
  const validCert = '-----BEGIN CERTIFICATE-----\n' + 'M'.repeat(120) + '\n-----END CERTIFICATE-----';
  const validKey = '-----BEGIN PRIVATE KEY-----\n' + 'M'.repeat(120) + '\n-----END PRIVATE KEY-----';

  async function certErrors(certificatePem: string): Promise<number> {
    const inst = plainToInstance(AdpMTLSOAuth2CredentialsDTO, { ...base, certificatePem, privateKeyPem: validKey });
    return fieldErrors(inst);
  }
  async function keyErrors(privateKeyPem: string): Promise<number> {
    const inst = plainToInstance(AdpMTLSOAuth2CredentialsDTO, { ...base, certificatePem: validCert, privateKeyPem });
    return fieldErrors(inst);
  }

  it('accepts a well-formed CERTIFICATE PEM', async () => {
    expect(await certErrors(validCert)).toBe(0);
  });

  it('rejects a header-less base64 blob as certificatePem', async () => {
    expect(await certErrors('M'.repeat(120))).toBeGreaterThan(0);
  });

  it('rejects mismatched BEGIN/END markers on certificatePem', async () => {
    expect(await certErrors('-----BEGIN CERTIFICATE-----\n' + 'M'.repeat(120) + '\n-----END PRIVATE KEY-----')).toBeGreaterThan(0);
  });

  it('rejects a certificatePem under the 50-char @Length floor', async () => {
    // Any string satisfying PEM_CERT_PATTERN already exceeds 50 chars purely
    // from the BEGIN/END marker overhead, so a genuinely under-floor value
    // can't also look PEM-shaped — this exercises the @Length constraint on
    // its own with a short, clearly non-PEM string.
    expect(await certErrors('too-short')).toBeGreaterThan(0);
  });

  it.each(['PRIVATE KEY', 'RSA PRIVATE KEY', 'EC PRIVATE KEY', 'ENCRYPTED PRIVATE KEY'])(
    'accepts a %s PEM as privateKeyPem',
    async (header) => {
      const key = `-----BEGIN ${header}-----\n` + 'M'.repeat(120) + `\n-----END ${header}-----`;
      expect(await keyErrors(key)).toBe(0);
    },
  );

  it('rejects a header-less base64 blob as privateKeyPem', async () => {
    expect(await keyErrors('M'.repeat(120))).toBeGreaterThan(0);
  });

  // NOTE: unlike PEM_CERT_PATTERN (fixed 'CERTIFICATE' header both ends),
  // PEM_KEY_PATTERN's `(?:RSA |EC |ENCRYPTED )?` prefix is independently
  // optional on BEGIN and END, so e.g. 'BEGIN RSA PRIVATE KEY' +
  // 'END EC PRIVATE KEY' is NOT rejected — a real but out-of-scope gap
  // (not one of the findings this suite is closing); not asserted here
  // since the DTO does not actually reject it.

  it('rejects a privateKeyPem under the 50-char @Length floor', async () => {
    expect(await keyErrors('too-short')).toBeGreaterThan(0);
  });

  it('accepts an instance with tokenUrl omitted (optional field)', async () => {
    const inst = plainToInstance(AdpMTLSOAuth2CredentialsDTO, { ...base, certificatePem: validCert, privateKeyPem: validKey });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── S3CredentialsDTO.accessKeyId — charset + endpoint-aware length (DTO-BUG-013/DTO-TEST-006) ──

describe('S3CredentialsDTO.accessKeyId — charset + endpoint-aware length', () => {
  const base = {
    secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
    region: 'us-east-1',
    bucket: 'my-data',
  };

  async function accessKeyIdErrors(accessKeyId: string, endpoint?: string): Promise<number> {
    const inst = plainToInstance(S3CredentialsDTO, { ...base, accessKeyId, ...(endpoint ? { endpoint } : {}) });
    return fieldErrors(inst);
  }

  it('accepts a real uppercase AWS accessKeyId with no endpoint (regression)', async () => {
    expect(await accessKeyIdErrors('AKIAIOSFODNN7EXAMPLE')).toBe(0);
  });

  it('accepts a lowercase 10-char MinIO root key ("minioadmin") when endpoint is set', async () => {
    expect(await accessKeyIdErrors('minioadmin', 'https://minio.example.com')).toBe(0);
  });

  it('accepts a lowercase 32-char Cloudflare-R2-style hex key when endpoint is set', async () => {
    expect(await accessKeyIdErrors('a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6', 'https://r2.example.com')).toBe(0);
  });

  it('accepts a mixed-case alphanumeric key with no endpoint (16+ chars)', async () => {
    expect(await accessKeyIdErrors('MyMixedCase1234567', undefined)).toBe(0);
  });

  it('rejects the same 10-char MinIO-style key when endpoint is NOT set (AWS-shape min still enforced)', async () => {
    expect(await accessKeyIdErrors('minioadmin')).toBeGreaterThan(0);
  });

  it('rejects an accessKeyId under the 3-char floor even with endpoint set', async () => {
    expect(await accessKeyIdErrors('ab', 'https://minio.example.com')).toBeGreaterThan(0);
  });

  it('rejects an accessKeyId with disallowed characters (hyphen) regardless of endpoint', async () => {
    expect(await accessKeyIdErrors('minio-admin-key', 'https://minio.example.com')).toBeGreaterThan(0);
  });

  it('rejects an accessKeyId over the 128-char ceiling even with endpoint set', async () => {
    expect(await accessKeyIdErrors('a'.repeat(129), 'https://minio.example.com')).toBeGreaterThan(0);
  });
});

// ── SfmcOAuth2CredentialsDTO.subdomain (shared-dto-005-01) ──
describe('SfmcOAuth2CredentialsDTO.subdomain — tenant-specific subdomain', () => {
  const base = { clientId: 'client-id', clientSecret: 'client-secret' };
  const errs = (subdomain: string) => fieldErrors(plainToInstance(SfmcOAuth2CredentialsDTO, { ...base, subdomain }));

  // First value is the example in Salesforce's own documentation.
  it.each(['mc563885gzs27c5t9-63k636ttgm', 'mc0123456789', 'MC0abc'])('accepts %s', async (s) => {
    expect(await errs(s)).toBe(0);
  });

  it.each(['mc', 'mc-abc', 'mcabc-', 'abc123', 'mc123.evil.com', 'mc123/evil', 'mc123@evil', 'mc123#', 'mc123\n', 'mc_123'])('rejects %j (must stay one DNS label)', async (s) => {
    expect(await errs(s)).toBeGreaterThan(0);
  });
});
