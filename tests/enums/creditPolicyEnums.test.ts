import { BillingModeENUM } from '@redbricksoftware/token-svc-sdk/types';
import { CreditBillingPeriodENUM } from '@redbricksoftware/token-svc-sdk/types';
import { CreditOverageStatusENUM } from '@redbricksoftware/token-svc-sdk/types';
import { NotificationTypeENUM } from '../../src/shared/enums/notificationType.enum.js';
import { TokenBudgetBlockerENUM } from '@redbricksoftware/token-svc-sdk/types';
import { CreditGrantSourceENUM } from '@redbricksoftware/token-svc-sdk/types';

describe('credit policy + notification enums', () => {
  it('BillingModeENUM is PREPAID/POSTPAID', () => {
    expect(Object.values(BillingModeENUM)).toEqual(['PREPAID', 'POSTPAID']);
  });
  it('CreditBillingPeriodENUM is MONTHLY/QUARTERLY/ANNUALLY', () => {
    expect(Object.values(CreditBillingPeriodENUM)).toEqual(['MONTHLY', 'QUARTERLY', 'ANNUALLY']);
  });
  it('CreditOverageStatusENUM has the states of the column in token-svc', () => {
    expect(Object.values(CreditOverageStatusENUM)).toEqual(['PENDING', 'INVOICED', 'DELETED_AT_STRIPE']);
  });
  it('NotificationTypeENUM seeds the billing producers', () => {
    expect(Object.values(NotificationTypeENUM)).toEqual(['CREDIT_THRESHOLD', 'CREDIT_CUTOFF', 'CREDIT_OVERAGE', 'TIER_RATE_CHANGE']);
  });
  it('TokenBudgetBlockerENUM gains CREDITS (additive, cents periods preserved)', () => {
    expect(TokenBudgetBlockerENUM.CREDITS).toBe('CREDITS');
    expect(TokenBudgetBlockerENUM.DAY).toBe('DAY');
  });
  it('CreditGrantSourceENUM gains ROLLOVER (D is first consumer; C also uses it)', () => {
    expect(CreditGrantSourceENUM.ROLLOVER).toBe('ROLLOVER');
    expect(Object.values(CreditGrantSourceENUM)).toContain('PLAN_ALLOTMENT');
  });
});
