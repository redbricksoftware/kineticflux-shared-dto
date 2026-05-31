/**
 * Tests for RolePermission entity constraints.
 * Audit ref: 2026-05-29-shared-dto.md HIGH-1
 */
import 'reflect-metadata';
import { getMetadataArgsStorage } from 'typeorm';
import { RolePermission } from '../../src/auth/rolePermission.entity.js';

describe('RolePermission entity', () => {
  it('has a @Unique constraint on (roleId, permissionId)', () => {
    const storage = getMetadataArgsStorage();
    const uniques = storage.uniques.filter((u) => u.target === RolePermission);
    const hasDuplicateGrantConstraint = uniques.some(
      (u) =>
        u.name === 'UQ_role_permissions_role_permission' &&
        Array.isArray(u.columns) &&
        (u.columns as string[]).includes('roleId') &&
        (u.columns as string[]).includes('permissionId'),
    );
    expect(hasDuplicateGrantConstraint).toBe(true);
  });
});
