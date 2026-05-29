import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import {
  BillingExportRunRowDTO,
  TriggerBillingExportDTO,
  BillingExportPayloadDTO,
} from '../../src/token-svc/billingExport.dto.js';
import { TokenBillingExportStatusENUM } from '../../src/shared/enums/tokenBillingExportStatus.enum.js';

describe('Billing export DTOs', () => {
  it('TriggerBillingExportDTO accepts a YYYY-MM period', () => {
    const dto = plainToInstance(TriggerBillingExportDTO, { period: '2026-04' });
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('TriggerBillingExportDTO rejects malformed period', () => {
    expect(validateSync(plainToInstance(TriggerBillingExportDTO, { period: '2026' })).length).toBeGreaterThan(0);
    expect(validateSync(plainToInstance(TriggerBillingExportDTO, { period: '2026-13' })).length).toBeGreaterThan(0);
  });

  it('BillingExportRunRowDTO is shape-compatible with a row', () => {
    const r: BillingExportRunRowDTO = {
      id: 'rr',
      orgId: 'oo',
      periodStart: '2026-04-01T00:00:00.000Z',
      periodEnd: '2026-05-01T00:00:00.000Z',
      totalCostCents: '1234567',
      currency: 'USD',
      eventCount: 42000,
      status: TokenBillingExportStatusENUM.DELIVERED,
      attempts: 1,
      lastError: null,
      deliveredAt: '2026-05-01T00:30:00.000Z',
      payloadHash: 'sha256:abc',
      createdAt: '2026-05-01T00:00:00.000Z',
    };
    expect(r.status).toBe('DELIVERED');
  });

  it('BillingExportPayloadDTO carries breakdown rows', () => {
    const p: BillingExportPayloadDTO = {
      orgId: 'oo',
      currency: 'USD',
      period: { start: '2026-04-01T00:00:00.000Z', end: '2026-05-01T00:00:00.000Z' },
      totalCostCents: '1234567',
      eventCount: 42000,
      breakdownByModel: [{
        llm: 'anthropic', model: 'claude-sonnet-4-6',
        inputTokens: '12345678', outputTokens: '234567',
        cacheWriteTokens: '1000', cacheReadTokens: '50000',
        costCents: '987654',
      }],
      lineItemsUrl: 'https://token-svc/.../exports/runId.csv?sig=...',
    };
    expect(p.breakdownByModel[0].llm).toBe('anthropic');
  });
});
