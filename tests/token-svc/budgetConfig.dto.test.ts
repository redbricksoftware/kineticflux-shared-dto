import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import {
  OrgBudgetConfigDTO,
  UpdateOrgBudgetConfigDTO,
} from '../../src/token-svc/budgetConfig.dto.js';

describe('Budget config DTOs', () => {
  it('UpdateOrgBudgetConfigDTO accepts yearly-only payload', () => {
    const dto = plainToInstance(UpdateOrgBudgetConfigDTO, {
      yearlyWarningCents: '5000000',
      yearlyCutoffCents: '10000000',
    });
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('UpdateOrgBudgetConfigDTO rejects non-numeric strings', () => {
    const dto = plainToInstance(UpdateOrgBudgetConfigDTO, {
      yearlyWarningCents: 'abc',
      yearlyCutoffCents: '10000000',
    });
    expect(validateSync(dto).length).toBeGreaterThan(0);
  });

  it('OrgBudgetConfigDTO is shape-compatible with a row response', () => {
    const row: OrgBudgetConfigDTO = {
      orgId: 'oo',
      yearlyWarningCents: '5000000',
      yearlyCutoffCents: '10000000',
      monthlyWarningCents: null,
      monthlyCutoffCents: null,
      weeklyWarningCents: null,
      weeklyCutoffCents: null,
      dailyWarningCents: null,
      dailyCutoffCents: null,
      currency: 'USD',
    };
    expect(row.yearlyCutoffCents).toBe('10000000');
  });
});
