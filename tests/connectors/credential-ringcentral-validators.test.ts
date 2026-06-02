/**
 * TDD: RingCentral accountId/extensionId length bounds (L9).
 *
 * Audit ref: 2026-05-29-shared-dto-findings.md LOW-9
 *
 * accountId and extensionId are opaque numeric strings discovered via the API.
 * Real values are 9-12 digit strings (e.g. '400123456'). @Length(1, 64) allows
 * generous headroom while rejecting clearly wrong values.
 */
import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { RingcentralOAuth2CredentialsDTO } from '../../src/connectors/credentials/ringcentral-oauth2-credentials.dto.js';

async function fieldErrors(instance: object): Promise<number> {
  const errs = await validate(instance);
  return errs.reduce((n, e) => n + Object.keys(e.constraints ?? {}).length, 0);
}

const base = {
  environment: 'production' as const,
  accessToken: 'RCRC_access_token_example_1234567890',
  refreshToken: 'RCRC_refresh_token_example_1234567890',
  accountId: '400123456',
  extensionId: '400123789',
};

describe('RingcentralOAuth2CredentialsDTO.accountId — length 1-64', () => {
  it('accepts a normal accountId', async () => {
    const inst = plainToInstance(RingcentralOAuth2CredentialsDTO, base);
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('rejects an empty accountId', async () => {
    const inst = plainToInstance(RingcentralOAuth2CredentialsDTO, {
      ...base,
      accountId: '',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects an accountId longer than 64 chars', async () => {
    const inst = plainToInstance(RingcentralOAuth2CredentialsDTO, {
      ...base,
      accountId: 'a'.repeat(65),
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts an accountId at exactly 64 chars', async () => {
    const inst = plainToInstance(RingcentralOAuth2CredentialsDTO, {
      ...base,
      accountId: 'a'.repeat(64),
    });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

describe('RingcentralOAuth2CredentialsDTO.extensionId — length 1-64', () => {
  it('rejects an empty extensionId', async () => {
    const inst = plainToInstance(RingcentralOAuth2CredentialsDTO, {
      ...base,
      extensionId: '',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects an extensionId longer than 64 chars', async () => {
    const inst = plainToInstance(RingcentralOAuth2CredentialsDTO, {
      ...base,
      extensionId: 'e'.repeat(65),
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts an extensionId at exactly 64 chars', async () => {
    const inst = plainToInstance(RingcentralOAuth2CredentialsDTO, {
      ...base,
      extensionId: 'e'.repeat(64),
    });
    expect(await fieldErrors(inst)).toBe(0);
  });
});
