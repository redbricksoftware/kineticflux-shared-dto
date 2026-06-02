// tests/auth/auth.dto.test.ts
// L11 — PasswordResetConfirmDTO.token format guard

import 'reflect-metadata';
import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { PasswordResetConfirmDTO } from '../../src/auth/auth.dto.js';

function violations(payload: unknown) {
  const dto = plainToInstance(PasswordResetConfirmDTO, payload);
  const errs = validateSync(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

const validToken = '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e.abcd1234-5678-90ab-cdef-1234567890ab';
const validPassword = 'correct-horse-battery-staple';

describe('PasswordResetConfirmDTO — token format guard (L11)', () => {
  it('accepts a well-formed token string', () => {
    expect(violations({ token: validToken, newPassword: validPassword })).toHaveLength(0);
  });

  it('rejects a token with embedded whitespace', () => {
    const v = violations({ token: 'abc def ghi', newPassword: validPassword });
    const err = v.find((e) => e.property === 'token');
    expect(err).toBeDefined();
  });

  it('rejects a token that is only whitespace', () => {
    const v = violations({ token: '   ', newPassword: validPassword });
    const err = v.find((e) => e.property === 'token');
    expect(err).toBeDefined();
  });

  it('rejects a token that is too short', () => {
    const v = violations({ token: 'abc', newPassword: validPassword });
    const err = v.find((e) => e.property === 'token');
    expect(err).toBeDefined();
  });

  it('rejects an empty token', () => {
    const v = violations({ token: '', newPassword: validPassword });
    const err = v.find((e) => e.property === 'token');
    expect(err).toBeDefined();
  });
});
