import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import {
  BudgetCheckDTO,
  BudgetVerdictDTO,
  EstimateDTO,
} from '../../src/token-svc/budgetCheck.dto.js';
import { TokenBudgetBlockerENUM } from '../../src/shared/enums/tokenBudgetBlocker.enum.js';

describe('Budget check DTOs', () => {
  it('BudgetCheckDTO accepts a payload without an estimate', () => {
    const dto = plainToInstance(BudgetCheckDTO, { llm: 'anthropic', model: 'claude-sonnet-4-6' });
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('BudgetCheckDTO accepts a payload with a full estimate', () => {
    const dto = plainToInstance(BudgetCheckDTO, {
      llm: 'anthropic',
      model: 'claude-sonnet-4-6',
      estimate: { inputTokens: '1000', outputTokens: '500', cacheWriteTokens: '0', cacheReadTokens: '0' },
    });
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('EstimateDTO rejects non-numeric token strings', () => {
    const dto = plainToInstance(EstimateDTO, { inputTokens: 'oops', outputTokens: '0' });
    expect(validateSync(dto).length).toBeGreaterThan(0);
  });

  it('BudgetVerdictDTO is shape-compatible with a server verdict', () => {
    const v: BudgetVerdictDTO = {
      configured: true,
      canProceed: true,
      warningTriggered: false,
      blockedBy: null,
      currency: 'USD',
      estimatedCostCents: '0',
      remaining: { day: null, week: null, month: '500000', year: '5000000' },
      cap: { day: null, week: null, month: '1000000', year: '10000000' },
    };
    expect(v.remaining.year).toBe('5000000');
  });

  it('BudgetVerdictDTO carries blockedBy when canProceed is false', () => {
    const v: BudgetVerdictDTO = {
      configured: true,
      canProceed: false,
      warningTriggered: true,
      blockedBy: TokenBudgetBlockerENUM.MONTH,
      currency: 'USD',
      estimatedCostCents: '12345',
      remaining: { day: null, week: null, month: '0', year: '5000000' },
      cap: { day: null, week: null, month: '1000000', year: '10000000' },
    };
    expect(v.blockedBy).toBe('MONTH');
  });

  it('BudgetVerdictDTO configured=false means no cap enforced', () => {
    const v: BudgetVerdictDTO = {
      configured: false,
      canProceed: true,
      warningTriggered: false,
      blockedBy: null,
      currency: 'USD',
      estimatedCostCents: '0',
      remaining: { day: null, week: null, month: null, year: '0' },
      cap: { day: null, week: null, month: null, year: null },
    };
    expect(v.configured).toBe(false);
  });

  // TOKSVC-ARCH-005: estimatedCostCents is OPTIONAL — the producer
  // (token-svc BudgetService.check()) omits it entirely on a bare
  // balance-only check (no `estimate` in the request body), it does not
  // send '0'. A required field here would misrepresent the real wire shape.
  it('BudgetVerdictDTO omits estimatedCostCents on a balance-only verdict', () => {
    const v: BudgetVerdictDTO = {
      configured: true,
      canProceed: true,
      warningTriggered: false,
      blockedBy: null,
      currency: 'USD',
      remaining: { day: null, week: null, month: '500000', year: '5000000' },
      cap: { day: null, week: null, month: '1000000', year: '10000000' },
    };
    expect(v.estimatedCostCents).toBeUndefined();
  });

  // TOKSVC-ARCH-005 / ASMISC-24: `cap` lets a consumer build a
  // budget-exceeded error without a secondary budget-config round-trip
  // (svc's BudgetGate.assertCanProceed reads it directly off the verdict).
  it('BudgetVerdictDTO.cap carries the configured cutoff per period', () => {
    const v: BudgetVerdictDTO = {
      configured: true,
      canProceed: false,
      warningTriggered: true,
      blockedBy: TokenBudgetBlockerENUM.DAY,
      currency: 'USD',
      estimatedCostCents: '999',
      remaining: { day: '0', week: '100', month: '5000', year: '50000' },
      cap: { day: '1000', week: '7000', month: '30000', year: '365000' },
    };
    expect(v.cap.day).toBe('1000');
  });
});
