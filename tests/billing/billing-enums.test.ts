import { PlanKeyENUM } from '../../src/shared/enums/planKey.enum.js';
import { SubscriptionStatusENUM } from '../../src/shared/enums/subscriptionStatus.enum.js';
import { PermissionENUM } from '../../src/shared/enums/permission.enum.js';

describe('billing enums + permission', () => {
  it('PlanKeyENUM is TEAM/ENTERPRISE, key===value, no Free', () => {
    expect(Object.values(PlanKeyENUM)).toEqual(['TEAM', 'ENTERPRISE']);
    expect(PlanKeyENUM.TEAM).toBe('TEAM');
  });
  it('SubscriptionStatusENUM covers the full lifecycle', () => {
    expect(Object.values(SubscriptionStatusENUM)).toEqual(['TRIALING', 'ACTIVE', 'PAST_DUE', 'GRACE', 'SUSPENDED', 'CANCELED']);
  });
  it('PermissionENUM has BILLING_MANAGE', () => {
    expect(PermissionENUM.BILLING_MANAGE).toBe('BILLING_MANAGE');
  });
});
