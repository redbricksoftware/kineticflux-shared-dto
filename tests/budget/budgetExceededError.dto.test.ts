import type { BudgetExceededErrorDTO } from '../../src/budget/budgetExceededError.dto.js';
import { TokenBudgetBlockerENUM } from '../../src/shared/enums/tokenBudgetBlocker.enum.js';

describe('BudgetExceededErrorDTO', () => {
  it('round-trips a fully-populated error body', () => {
    const dto: BudgetExceededErrorDTO = {
      code: 'BUDGET_EXCEEDED',
      blockedBy: TokenBudgetBlockerENUM.MONTH,
      remaining: { day: '5000', week: '20000', month: '0', year: '850000' },
      cap: { day: null, week: null, month: '100000', year: null },
      currency: 'USD',
      message: 'Monthly budget cap reached',
    };
    const json = JSON.parse(JSON.stringify(dto));
    expect(json.code).toBe('BUDGET_EXCEEDED');
    expect(json.blockedBy).toBe('MONTH');
    expect(json.cap.month).toBe('100000');
    expect(json.remaining.month).toBe('0');
  });

  it('accepts all-null caps when token-svc config fetch fails', () => {
    const dto: BudgetExceededErrorDTO = {
      code: 'BUDGET_EXCEEDED',
      blockedBy: TokenBudgetBlockerENUM.DAY,
      remaining: { day: '0', week: '0', month: '0', year: '0' },
      cap: { day: null, week: null, month: null, year: null },
      currency: 'USD',
      message: 'Daily budget cap reached',
    };
    expect(dto.cap.day).toBeNull();
  });
});
