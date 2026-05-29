import {
  TokenPeriodTypeENUM,
  TokenApiKeyScopeENUM,
  TokenAlertThresholdENUM,
  TokenBillingExportStatusENUM,
  TokenBudgetBlockerENUM,
} from '../../src/shared/enums/index.js';

describe('token-svc enums', () => {
  it('TokenPeriodTypeENUM has DAY/WEEK/MONTH/YEAR', () => {
    expect(TokenPeriodTypeENUM.DAY).toBe('DAY');
    expect(TokenPeriodTypeENUM.WEEK).toBe('WEEK');
    expect(TokenPeriodTypeENUM.MONTH).toBe('MONTH');
    expect(TokenPeriodTypeENUM.YEAR).toBe('YEAR');
  });

  it('TokenApiKeyScopeENUM has ORG/ADMIN', () => {
    expect(TokenApiKeyScopeENUM.ORG).toBe('ORG');
    expect(TokenApiKeyScopeENUM.ADMIN).toBe('ADMIN');
  });

  it('TokenAlertThresholdENUM has WARNING/CUTOFF', () => {
    expect(TokenAlertThresholdENUM.WARNING).toBe('WARNING');
    expect(TokenAlertThresholdENUM.CUTOFF).toBe('CUTOFF');
  });

  it('TokenBillingExportStatusENUM has PENDING/DELIVERED/FAILED', () => {
    expect(TokenBillingExportStatusENUM.PENDING).toBe('PENDING');
    expect(TokenBillingExportStatusENUM.DELIVERED).toBe('DELIVERED');
    expect(TokenBillingExportStatusENUM.FAILED).toBe('FAILED');
  });

  it('TokenBudgetBlockerENUM has DAY/WEEK/MONTH/YEAR', () => {
    expect(TokenBudgetBlockerENUM.DAY).toBe('DAY');
    expect(TokenBudgetBlockerENUM.WEEK).toBe('WEEK');
    expect(TokenBudgetBlockerENUM.MONTH).toBe('MONTH');
    expect(TokenBudgetBlockerENUM.YEAR).toBe('YEAR');
  });
});
