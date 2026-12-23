import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { TopFlowItemDTO } from '../../src/cost/topFlows.dto.js';
import { UsageBreakdownItemDTO } from '../../src/cost/usageBreakdown.dto.js';
import { DailyUsageRollupDTO } from '../../src/cost/usageRollup.dto.js';

describe('unknownCostEventCount beside a sum (D100)', () => {
  const sums = [
    { dto: DailyUsageRollupDTO, row: { date: '2026-04-01', totalCostCents: '0', eventCount: '2' } },
    { dto: UsageBreakdownItemDTO, row: { key: 'cohere', label: null, totalCostCents: '0', eventCount: '2' } },
    { dto: TopFlowItemDTO, row: { flowId: '11111111-1111-4111-8111-111111111111', flowName: null, totalCostCents: '0', runCount: '1' } },
  ];

  it.each(sums)('$dto.name: a count as text, and none from an older token-svc', ({ dto, row }) => {
    const errors = (more: object) => validateSync(plainToInstance<object, object>(dto, { ...row, ...more }), { whitelist: true, forbidNonWhitelisted: true });
    expect(errors({})).toHaveLength(0);
    expect(errors({ unknownCostEventCount: '2' })).toHaveLength(0);
    expect(errors({ unknownCostEventCount: '-1' })).toHaveLength(1);
  });
});
