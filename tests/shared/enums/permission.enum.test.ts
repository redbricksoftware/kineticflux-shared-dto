import { PermissionENUM } from '../../../src/shared/enums/permission.enum.js';

describe('PermissionENUM — ORG_BUDGET_MANAGE', () => {
  it('exposes ORG_BUDGET_MANAGE as a string-valued member', () => {
    expect(PermissionENUM.ORG_BUDGET_MANAGE).toBe('ORG_BUDGET_MANAGE');
  });
});
