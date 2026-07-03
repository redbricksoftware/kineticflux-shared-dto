import { RoleENUM } from '../../../src/shared/enums/role.enum.js';

// DTO-ARCH-012: RoleENUM is a Postgres-backed enum (roles.role column) with
// the same drift class as PermissionENUM — no full-inventory snapshot
// previously existed. If this test fails after an intentional enum change,
// update the expected list AND land the matching svc ALTER TYPE migration.
describe('RoleENUM — full inventory snapshot (DTO-ARCH-012)', () => {
  it('matches the pinned member list exactly', () => {
    expect(Object.values(RoleENUM).sort()).toEqual(
      ['VIEWER', 'MEMBER', 'OPERATOR', 'ADMIN', 'OWNER', 'PLATFORM_ADMIN', 'SUPER_ADMIN'].sort(),
    );
  });
});
