/**
 * Serialization contract for the User entity — BLOCKLIST model.
 *
 * User is DTO-gated in responses (svc returns UserSummaryDTO / ProfileResponseDTO,
 * never the raw entity), but serialization is still BLOCKLIST: the global
 * default-expose ClassSerializerInterceptor emits every field unless it carries
 * @Exclude(). This suite pins the FULL exposed/excluded key set so that a new
 * sensitive column added WITHOUT @Exclude() — or an accidental removal of an
 * existing @Exclude() — turns RED here instead of silently leaking into an API
 * payload.
 *
 * Audit ref: L4 — verificationCodeExpiry, passwordResetCodeExpiresAt must never
 * appear in API payloads (both live in EXCLUDED_KEYS below).
 *
 * MAINTENANCE: when you add a column to User, add it to buildFullUser() AND to
 * EXPOSED_KEYS (intended-safe field) or EXCLUDED_KEYS (sensitive — then also add
 * @Exclude() to the entity). The exact-key-set assertion fails until you do.
 */
import 'reflect-metadata';
import { instanceToPlain } from 'class-transformer';
import { User } from '../../src/auth/user.entity.js';

// Sensitive columns — MUST be stripped from every serialization (each carries @Exclude()).
const EXCLUDED_KEYS = [
  'hashedPassword',
  'verificationCode',
  'verificationCodeExpiry',
  'passwordResetCodeHash',
  'passwordResetCodeExpiresAt',
] as const;

// Everything else on the entity — intentionally exposed under the blocklist default.
// tokenVersion IS exposed (it carries @ApiProperty, no @Exclude); the OAuth subject
// IDs (google/apple/facebookUserId) are ALSO exposed — they carry @ApiPropertyOptional,
// no @Exclude — so they are pinned here as PRESENT per their actual decorator status.
const EXPOSED_KEYS = [
  'userId',
  'emailOrUserName',
  'name',
  'userVerified',
  'googleUserId',
  'appleUserId',
  'facebookUserId',
  'tokenVersion',
  'preferredLanguage',
  'preferredTheme',
  'notificationPreferences',
  'isAccountActive',
  'mustChangePassword',
  'roleMemberships',
  'standardFields',
] as const;

/**
 * A User with EVERY column populated with a concrete non-null value — so that
 * @Exclude() stripping is observable (a sensitive field present on the instance
 * but absent from the plain output proves the exclusion actually fired).
 */
function buildFullUser(): User {
  return Object.assign(new User(), {
    userId: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    emailOrUserName: 'jane@acme.com',
    name: 'Jane Doe',
    hashedPassword: 'bcrypt$secret',
    verificationCode: 'verif-abc123',
    verificationCodeExpiry: new Date('2026-05-09T12:34:56.789Z'),
    userVerified: true,
    googleUserId: '110248495614130842360',
    appleUserId: '001234.abcdef1234567890.0123',
    facebookUserId: '10218409123456789',
    tokenVersion: 3,
    passwordResetCodeHash: 'reset-hash-xyz',
    passwordResetCodeExpiresAt: new Date('2026-05-10T12:00:00.000Z'),
    preferredLanguage: 'en',
    preferredTheme: 'light',
    notificationPreferences: { emailEnabled: true, disabledTypes: [] },
    isAccountActive: true,
    mustChangePassword: false,
    roleMemberships: [],
    standardFields: {
      createdDate: new Date('2026-01-01T00:00:00.000Z'),
      updatedDate: new Date('2026-02-01T00:00:00.000Z'),
    },
  });
}

describe('User serialization contract (blocklist — full exposed/excluded key set)', () => {
  it.each(EXCLUDED_KEYS)('strips sensitive column %s from instanceToPlain output', (key) => {
    expect(instanceToPlain(buildFullUser())).not.toHaveProperty(key);
  });

  it.each(EXPOSED_KEYS)('exposes intended-safe field %s in instanceToPlain output', (key) => {
    expect(instanceToPlain(buildFullUser())).toHaveProperty(key);
  });

  // Leak-catcher: the plain output must contain EXACTLY the intended-safe keys and
  // nothing else. A new column exposed without @Exclude(), or a removed @Exclude(),
  // introduces an unexpected key here and reds this assertion.
  it('exposes exactly the intended-safe key set and no more', () => {
    const plain = instanceToPlain(buildFullUser());
    expect(Object.keys(plain).sort()).toEqual([...EXPOSED_KEYS].sort());
  });

  // L4 focus: verification/reset expiry timestamps are never serialized.
  it('never serializes verification/reset expiry timestamps (L4)', () => {
    const plain = instanceToPlain(buildFullUser());
    expect(plain).not.toHaveProperty('verificationCodeExpiry');
    expect(plain).not.toHaveProperty('passwordResetCodeExpiresAt');
  });
});
