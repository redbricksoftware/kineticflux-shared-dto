import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import {
  BillingExportBreakdownRowDTO,
  BillingExportPayloadDTO,
  BillingExportRunRowDTO,
  TriggerBillingExportDTO,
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

describe('BillingExportPayloadDTO breakdownByModel nested validation (N16)', () => {
  const VALID_ROW = {
    llm: 'anthropic',
    model: 'claude-sonnet-4-6',
    inputTokens: '12345678',
    outputTokens: '234567',
    cacheWriteTokens: '1000',
    cacheReadTokens: '50000',
    costCents: '987654',
  };

  it('a well-formed BillingExportBreakdownRowDTO has no validation errors', () => {
    const dto = plainToInstance(BillingExportBreakdownRowDTO, VALID_ROW);
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('BillingExportPayloadDTO validates nested breakdownByModel rows', () => {
    const payload = {
      orgId: 'oo',
      currency: 'USD',
      period: { start: '2026-04-01T00:00:00.000Z', end: '2026-05-01T00:00:00.000Z' },
      totalCostCents: '1234567',
      eventCount: 42000,
      breakdownByModel: [VALID_ROW],
      lineItemsUrl: 'https://token-svc/exports/run.csv',
    };
    const dto = plainToInstance(BillingExportPayloadDTO, payload);
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('BillingExportPayloadDTO fails when breakdownByModel is not an array', () => {
    const payload = {
      orgId: 'oo',
      currency: 'USD',
      period: { start: '2026-04-01T00:00:00.000Z', end: '2026-05-01T00:00:00.000Z' },
      totalCostCents: '1234567',
      eventCount: 42000,
      breakdownByModel: 'not-an-array',
      lineItemsUrl: 'https://token-svc/exports/run.csv',
    };
    const dto = plainToInstance(BillingExportPayloadDTO, payload);
    const errors = validateSync(dto);
    const fieldErrors = errors.filter((e) => e.property === 'breakdownByModel');
    expect(fieldErrors.length).toBeGreaterThan(0);
  });
});
