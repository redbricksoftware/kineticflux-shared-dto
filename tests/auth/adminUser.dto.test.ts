// tests/auth/adminUser.dto.test.ts
// L11 — GrantPlatformRoleDTO.roleENUM must only accept PLATFORM_ADMIN | SUPER_ADMIN

import 'reflect-metadata';
import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { GrantPlatformRoleDTO } from '../../src/auth/adminUser.dto.js';
import { RoleENUM } from '../../src/shared/enums/role.enum.js';

function violations(payload: unknown) {
  const dto = plainToInstance(GrantPlatformRoleDTO, payload);
  const errs = validateSync(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

describe('GrantPlatformRoleDTO — platform role restriction (L11)', () => {
  it('accepts PLATFORM_ADMIN', () => {
    expect(violations({ roleENUM: RoleENUM.PLATFORM_ADMIN })).toHaveLength(0);
  });

  it('accepts SUPER_ADMIN', () => {
    expect(violations({ roleENUM: RoleENUM.SUPER_ADMIN })).toHaveLength(0);
  });

  it('rejects an org-scoped role ADMIN', () => {
    const v = violations({ roleENUM: RoleENUM.ADMIN });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('roleENUM');
  });

  it('rejects VIEWER (org-scoped role)', () => {
    const v = violations({ roleENUM: RoleENUM.VIEWER });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('roleENUM');
  });

  it('rejects MEMBER (org-scoped role)', () => {
    const v = violations({ roleENUM: RoleENUM.MEMBER });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('roleENUM');
  });

  it('rejects OWNER (org-scoped role)', () => {
    const v = violations({ roleENUM: RoleENUM.OWNER });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('roleENUM');
  });

  it('rejects OPERATOR (org-scoped role)', () => {
    const v = violations({ roleENUM: RoleENUM.OPERATOR });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('roleENUM');
  });
});
