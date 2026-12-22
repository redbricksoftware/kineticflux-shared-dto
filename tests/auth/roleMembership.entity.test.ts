import 'reflect-metadata';
import { getMetadataArgsStorage } from 'typeorm';
import { RoleMembership } from '../../src/auth/roleMembership.entity.js';

// shared-dto-002-01: a revoked or removed membership keeps its row (isActive=false),
// so uniqueness that also covers inactive rows blocks granting the role again.
describe('RoleMembership uniqueness covers active rows only', () => {
  const storage = getMetadataArgsStorage();
  const unique = storage.indices.filter((i) => i.target === RoleMembership && i.unique);

  it('declares no unconditional unique constraint', () => {
    expect(storage.uniques.filter((u) => u.target === RoleMembership)).toEqual([]);
  });

  it('declares one active-only unique index per scope (org and platform)', () => {
    expect(unique.map((i) => ({ name: i.name, columns: i.columns, where: i.where }))).toEqual(
      expect.arrayContaining([
        { name: 'UQ_role_memberships_active_user_role_org', columns: ['userId', 'roleId', 'organizationId'], where: '"isActive" = true' },
        { name: 'UQ_role_memberships_active_user_role_platform', columns: ['userId', 'roleId'], where: '"organizationId" IS NULL AND "isActive" = true' },
      ]),
    );
    expect(unique).toHaveLength(2);
  });
});
