import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { DailyUsageRollupDTO, DailyUsageRollupResponseDTO } from '../../src/cost/usageRollup.dto.js';

describe('DailyUsageRollupDTO', () => {
  it('well-formed item passes validation', async () => {
    const item = plainToInstance(DailyUsageRollupDTO, {
      date: '2026-05-01',
      totalCostCents: '12345',
      eventCount: '42',
    });
    const errors = await validate(item);
    expect(errors).toHaveLength(0);
  });

  it('non-string totalCostCents (number) is rejected', async () => {
    const item = plainToInstance(DailyUsageRollupDTO, {
      date: '2026-05-01',
      totalCostCents: 9999,
      eventCount: '42',
    });
    const errors = await validate(item);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('totalCostCents');
  });

  it('missing totalCostCents is rejected', async () => {
    const item = plainToInstance(DailyUsageRollupDTO, {
      date: '2026-05-01',
      eventCount: '42',
    });
    const errors = await validate(item);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('totalCostCents');
  });

  it('rejects totalCostCents that is a non-numeric string', async () => {
    const dto = plainToInstance(DailyUsageRollupDTO, {
      date: '2026-05-23',
      totalCostCents: 'abc',
      eventCount: '37',
    });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'totalCostCents')).toBe(true);
  });
});

describe('DailyUsageRollupResponseDTO', () => {
  it('response wrapper round-trips valid data', async () => {
    const dto = plainToInstance(DailyUsageRollupResponseDTO, {
      items: [{ date: '2026-05-01', totalCostCents: '100', eventCount: '5' }],
      from: '2026-05-01T00:00:00.000Z',
      to: '2026-05-31T23:59:59.999Z',
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.items).toHaveLength(1);
    expect(dto.items[0].date).toBe('2026-05-01');
  });
});
