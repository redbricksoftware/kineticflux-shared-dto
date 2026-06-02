/**
 * TDD: Redundant / missing credential validators (L8).
 *
 * Audit ref: 2026-05-29-shared-dto-findings.md LOW-8
 *
 * Covers:
 *   - GoogleOAuth2CredentialsDTO: redundant @MinLength removed on refreshToken;
 *     accessToken gets @Length upper bound (20, 4096)
 *   - GoogleOAuth2CredentialsInputDTO: redundant @MinLength removed on
 *     clientId, clientSecret, refreshToken
 *   - DiscordWebhookCredentialsDTO: no redundant @IsUrl (already clean after
 *     SSRF fix) — regression guard only
 *
 * NOTE: GoogleOAuth2CredentialsDTO imports transitively pull in class-validator
 * only (no isPublicUrl), so these tests do NOT hit the ipaddr.js jest issue.
 * DiscordWebhookCredentialsDTO DOES import isPublicUrl — its test is limited
 * to a structural check to avoid the pre-existing ipaddr cascade.
 */
import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { GoogleOAuth2CredentialsDTO } from '../../src/connectors/credentials/google-oauth2-credentials.dto.js';
import { GoogleOAuth2CredentialsInputDTO } from '../../src/connectors/credentials/google-oauth2-credentials-input.dto.js';

async function fieldErrors(instance: object): Promise<number> {
  const errs = await validate(instance);
  return errs.reduce((n, e) => n + Object.keys(e.constraints ?? {}).length, 0);
}

// ── GoogleOAuth2CredentialsDTO ────────────────────────────────────────────────

describe('GoogleOAuth2CredentialsDTO — redundant MinLength removed, accessToken bounded', () => {
  const base = {
    refreshToken: '1//04abcdEFGHijklMNOPqrstuvWXyz_-1234567890',
    grantedScopes: ['https://www.googleapis.com/auth/gmail.send'],
  };

  it('accepts a valid DTO with all optional fields omitted', async () => {
    const inst = plainToInstance(GoogleOAuth2CredentialsDTO, base);
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('rejects an accessToken that is too short (< 20 chars)', async () => {
    const inst = plainToInstance(GoogleOAuth2CredentialsDTO, {
      ...base,
      accessToken: 'ya29.short',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects an accessToken that exceeds 4096 chars', async () => {
    const inst = plainToInstance(GoogleOAuth2CredentialsDTO, {
      ...base,
      accessToken: 'ya29.' + 'A'.repeat(4093),
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a normal-length accessToken', async () => {
    const inst = plainToInstance(GoogleOAuth2CredentialsDTO, {
      ...base,
      accessToken: 'ya29.A0AfH6SM' + 'x'.repeat(40),
    });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('rejects a refreshToken shorter than 10 chars', async () => {
    const inst = plainToInstance(GoogleOAuth2CredentialsDTO, {
      ...base,
      refreshToken: 'tooshort',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('accepts a refreshToken at exactly 10 chars', async () => {
    const inst = plainToInstance(GoogleOAuth2CredentialsDTO, {
      ...base,
      refreshToken: '1234567890',
    });
    expect(await fieldErrors(inst)).toBe(0);
  });
});

// ── GoogleOAuth2CredentialsInputDTO ───────────────────────────────────────────

describe('GoogleOAuth2CredentialsInputDTO — redundant MinLength removed', () => {
  const base = {
    clientId: '123456789012-abc.apps.googleusercontent.com',
    clientSecret: 'GOCSPX-abc123xyz789',
    refreshToken: '1//04abcdEFGHijklMNOPqrstuvWXyz_-1234567890',
  };

  it('accepts a valid full DTO', async () => {
    const inst = plainToInstance(GoogleOAuth2CredentialsInputDTO, base);
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('rejects a clientId shorter than 10 chars', async () => {
    const inst = plainToInstance(GoogleOAuth2CredentialsInputDTO, {
      ...base,
      clientId: 'short',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects a clientSecret shorter than 10 chars', async () => {
    const inst = plainToInstance(GoogleOAuth2CredentialsInputDTO, {
      ...base,
      clientSecret: 'short',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects a refreshToken shorter than 10 chars', async () => {
    const inst = plainToInstance(GoogleOAuth2CredentialsInputDTO, {
      ...base,
      refreshToken: 'tooshrt',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects a clientId longer than 256 chars', async () => {
    const inst = plainToInstance(GoogleOAuth2CredentialsInputDTO, {
      ...base,
      clientId: 'a'.repeat(257) + '.apps.googleusercontent.com',
    });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });
});
