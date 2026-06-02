/**
 * Tests that verification-expiry fields are excluded from serialized responses.
 * Audit ref: L4 — verificationCodeExpiry, passwordResetCodeExpiresAt must never
 * appear in API payloads.
 */
import 'reflect-metadata';
import { instanceToPlain } from 'class-transformer';
import { User } from '../../src/auth/user.entity.js';

function buildUser(): User {
  return Object.assign(new User(), {
    userId: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    emailOrUserName: 'jane@acme.com',
    name: 'Jane Doe',
    hashedPassword: 'bcrypt$secret',
    verificationCode: 'abc123',
    verificationCodeExpiry: new Date('2026-05-09T12:34:56.789Z'),
    userVerified: false,
    tokenVersion: 0,
    passwordResetCodeHash: null,
    passwordResetCodeExpiresAt: new Date('2026-05-10T12:00:00.000Z'),
    isAccountActive: true,
  });
}

describe('User serialization — verification-expiry fields excluded (L4)', () => {
  it('excludes verificationCodeExpiry from instanceToPlain output', () => {
    const plain = instanceToPlain(buildUser());
    expect(plain).not.toHaveProperty('verificationCodeExpiry');
  });

  it('excludes passwordResetCodeExpiresAt from instanceToPlain output', () => {
    const plain = instanceToPlain(buildUser());
    expect(plain).not.toHaveProperty('passwordResetCodeExpiresAt');
  });

  it('still excludes previously-excluded sensitive fields (hashedPassword, verificationCode, passwordResetCodeHash)', () => {
    const plain = instanceToPlain(buildUser());
    expect(plain).not.toHaveProperty('hashedPassword');
    expect(plain).not.toHaveProperty('verificationCode');
    expect(plain).not.toHaveProperty('passwordResetCodeHash');
  });

  it('still includes non-sensitive fields in instanceToPlain output', () => {
    const plain = instanceToPlain(buildUser());
    expect(plain).toHaveProperty('userId');
    expect(plain).toHaveProperty('emailOrUserName');
    expect(plain).toHaveProperty('name');
    expect(plain).toHaveProperty('userVerified');
    expect(plain).toHaveProperty('tokenVersion');
    expect(plain).toHaveProperty('isAccountActive');
  });
});
