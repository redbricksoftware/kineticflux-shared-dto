/**
 * TDD: SMTP secure field clarity (L10).
 *
 * Audit ref: 2026-05-29-shared-dto-findings.md LOW-10
 *
 * The `secure` field is typed as `string` (a boolean-string "true"/"false")
 * in the form, validated with @IsBooleanString(). It becomes a real boolean
 * in the resolved envelope (the materialiser calls JSON.parse on it).
 * A clarifying comment was added to the DTO; this test is the behavioral
 * regression guard.
 */
import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { SmtpCredentialsDTO } from '../../src/connectors/credentials/smtp-credentials.dto.js';

async function fieldErrors(instance: object): Promise<number> {
  const errs = await validate(instance);
  return errs.reduce((n, e) => n + Object.keys(e.constraints ?? {}).length, 0);
}

const base = {
  host: 'smtp.gmail.com',
  port: 587,
  username: 'apikey',
  password: 'super-secret-password',
};

describe('SmtpCredentialsDTO.secure — boolean-string validation', () => {
  it('accepts "true" as the secure value', async () => {
    const inst = plainToInstance(SmtpCredentialsDTO, { ...base, secure: 'true' });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('accepts "false" as the secure value', async () => {
    const inst = plainToInstance(SmtpCredentialsDTO, { ...base, secure: 'false' });
    expect(await fieldErrors(inst)).toBe(0);
  });

  it('rejects a non-boolean-string like "yes"', async () => {
    const inst = plainToInstance(SmtpCredentialsDTO, { ...base, secure: 'yes' });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });

  it('rejects an empty string for secure', async () => {
    const inst = plainToInstance(SmtpCredentialsDTO, { ...base, secure: '' });
    expect(await fieldErrors(inst)).toBeGreaterThan(0);
  });
});
