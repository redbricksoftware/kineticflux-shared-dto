/**
 * Tests that vault-routing internals are excluded from serialized responses.
 * Audit ref: H9 — vaultPath, wrappedDek, kekVersion must never appear in API payloads.
 */
import 'reflect-metadata';
import { instanceToPlain } from 'class-transformer';
import { SecretRef } from '../../src/secrets/secretRef.entity.js';
import { SecretKindENUM } from '../../src/shared/enums/secretKind.enum.js';
import { SecretRefMigrationStateENUM } from '../../src/shared/enums/secretRefMigrationState.enum.js';

function buildSecretRef(): SecretRef {
  return Object.assign(new SecretRef(), {
    secretRefId: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
    organizationId: '11111111-2222-3333-4444-555555555555',
    name: 'Slack OAuth — Production',
    kind: SecretKindENUM.OAUTH_TOKEN,
    vaultPath: 'kf/org/11111111/secret/7f4d2a3b',
    isActive: true,
    wrappedDek: 'vault:v1:base64encodedciphertext==',
    kekVersion: 1,
    migrationState: SecretRefMigrationStateENUM.PHASE2,
  });
}

describe('SecretRef serialization — vault-routing fields excluded (H9)', () => {
  it('excludes vaultPath from instanceToPlain output', () => {
    const plain = instanceToPlain(buildSecretRef());
    expect(plain).not.toHaveProperty('vaultPath');
  });

  it('excludes wrappedDek from instanceToPlain output', () => {
    const plain = instanceToPlain(buildSecretRef());
    expect(plain).not.toHaveProperty('wrappedDek');
  });

  it('excludes kekVersion from instanceToPlain output', () => {
    const plain = instanceToPlain(buildSecretRef());
    expect(plain).not.toHaveProperty('kekVersion');
  });

  it('still includes non-sensitive fields in instanceToPlain output', () => {
    const plain = instanceToPlain(buildSecretRef());
    expect(plain).toHaveProperty('secretRefId');
    expect(plain).toHaveProperty('organizationId');
    expect(plain).toHaveProperty('name');
    expect(plain).toHaveProperty('kind');
    expect(plain).toHaveProperty('isActive');
    expect(plain).toHaveProperty('migrationState');
  });
});
