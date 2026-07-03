/**
 * DTO-TEST-010: OrganizationVault carries the same class of Vault crypto
 * internals as SecretRef (transitKeyName, canaryCiphertext, vaultEntityId,
 * pendingCanaryCiphertext — all @Exclude()/@ApiHideProperty() per the
 * shared-dto-10-F1 comment), but unlike SecretRef (secretRef.serialization.test.ts,
 * H9) had no serialization-exclusion regression test. Mirrors that pattern.
 */
import 'reflect-metadata';
import { instanceToPlain } from 'class-transformer';
import { OrganizationVault } from '../../src/secrets/organizationVault.entity.js';
import { OrgVaultStatusENUM } from '../../src/shared/enums/orgVaultStatus.enum.js';

function buildOrganizationVault(): OrganizationVault {
  return Object.assign(new OrganizationVault(), {
    orgVaultId: '01936c3a-1234-7000-8000-000000000001',
    organizationId: '11111111-2222-3333-4444-555555555555',
    transitKeyName: 'kf-org-11111111-transit-key',
    kekVersion: 1,
    status: OrgVaultStatusENUM.ACTIVE,
    canaryCiphertext: 'vault:v1:canary-ciphertext-base64==',
    canaryExpected: 'kf-canary-v1',
    vaultEntityId: 'entity-abc123',
    pendingCanaryCiphertext: 'vault:v1:pending-canary-base64==',
    pendingKekVersion: 2,
  });
}

describe('OrganizationVault serialization — crypto internals excluded (DTO-TEST-010)', () => {
  it('excludes transitKeyName from instanceToPlain output', () => {
    const plain = instanceToPlain(buildOrganizationVault());
    expect(plain).not.toHaveProperty('transitKeyName');
  });

  it('excludes canaryCiphertext from instanceToPlain output', () => {
    const plain = instanceToPlain(buildOrganizationVault());
    expect(plain).not.toHaveProperty('canaryCiphertext');
  });

  it('excludes vaultEntityId from instanceToPlain output', () => {
    const plain = instanceToPlain(buildOrganizationVault());
    expect(plain).not.toHaveProperty('vaultEntityId');
  });

  it('excludes pendingCanaryCiphertext from instanceToPlain output', () => {
    const plain = instanceToPlain(buildOrganizationVault());
    expect(plain).not.toHaveProperty('pendingCanaryCiphertext');
  });

  it('still includes non-sensitive fields in instanceToPlain output', () => {
    const plain = instanceToPlain(buildOrganizationVault());
    expect(plain).toHaveProperty('orgVaultId');
    expect(plain).toHaveProperty('organizationId');
    expect(plain).toHaveProperty('status', OrgVaultStatusENUM.ACTIVE);
    expect(plain).toHaveProperty('kekVersion', 1);
    expect(plain).toHaveProperty('canaryExpected', 'kf-canary-v1');
    expect(plain).toHaveProperty('pendingKekVersion', 2);
  });
});
