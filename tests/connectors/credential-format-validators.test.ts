/**
 * TDD: Format validators (L7) for connector credential DTO fields.
 *
 * Audit ref: 2026-05-29-shared-dto-findings.md LOW-7
 *
 * Covers (non-isPublicUrl DTOs — no ipaddr.js transitive import):
 *   - AzureBlobCredentialsDTO.accountName — lowercase alphanumeric 3-24
 *   - ZoominfoPkiCredentialsDTO.username  — email format
 *   - PostgresCredentialsDTO.port         — digit-only string
 *   - MysqlCredentialsDTO.port            — digit-only string
 *   - MssqlCredentialsDTO.port            — digit-only string
 *   - SftpCredentialsDTO.host             — hostname/IPv4 format (already present — regression guard)
 *
 * NOTE: DatabricksPatCredentialsDTO.token format test is covered in
 * credential-format-validators-databricks.test.ts which is expected to
 * fail-to-run alongside other isPublicUrl-touching suites due to the
 * pre-existing ipaddr.js ESM/CJS jest interop issue (tracked separately —
 * same failure as credential-ssrf-urls.test.ts).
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

// ── SftpCredentialsDTO.host — hostname format (regression guard) ──────────────

describe('SftpCredentialsDTO.host — hostname format (already validated)', () => {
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

  it('accepts a valid IPv4 address as host', async () => {
    const inst = plainToInstance(SftpCredentialsDTO, {
      ...base,
      host: '192.168.1.1',
    });
    expect(await fieldErrors(inst)).toBe(0);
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
