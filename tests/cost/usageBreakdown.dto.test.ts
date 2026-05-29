import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { UsageBreakdownItemDTO, UsageBreakdownResponseDTO } from '../../src/cost/usageBreakdown.dto.js';
import { UsageBreakdownDimensionENUM } from '../../src/shared/enums/usageBreakdownDimension.enum.js';

describe('UsageBreakdownItemDTO', () => {
  it('label=null is accepted', async () => {
    const item = plainToInstance(UsageBreakdownItemDTO, {
      key: 'anthropic',
      label: null,
      totalCostCents: '500',
      eventCount: '10',
    });
    const errors = await validate(item);
    expect(errors).toHaveLength(0);
  });

  it('label populated is accepted', async () => {
    const item = plainToInstance(UsageBreakdownItemDTO, {
      key: 'anthropic',
      label: 'Anthropic',
      totalCostCents: '500',
      eventCount: '10',
    });
    const errors = await validate(item);
    expect(errors).toHaveLength(0);
  });

  it('rejects totalCostCents that is a non-numeric string', async () => {
    const item = plainToInstance(UsageBreakdownItemDTO, {
      key: 'anthropic',
      label: 'Anthropic',
      totalCostCents: 'abc',
      eventCount: '10',
    });
    const errors = await validate(item);
    expect(errors.some((e) => e.property === 'totalCostCents')).toBe(true);
  });
});

describe('UsageBreakdownResponseDTO', () => {
  it('by=VENDOR round-trips', async () => {
    const dto = plainToInstance(UsageBreakdownResponseDTO, {
      items: [{ key: 'anthropic', label: 'Anthropic', totalCostCents: '500', eventCount: '10' }],
      from: '2026-05-01T00:00:00.000Z',
      to: '2026-05-31T23:59:59.999Z',
      by: UsageBreakdownDimensionENUM.VENDOR,
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.by).toBe(UsageBreakdownDimensionENUM.VENDOR);
  });

  it('invalid by value is rejected', async () => {
    const dto = plainToInstance(UsageBreakdownResponseDTO, {
      items: [],
      from: '2026-05-01T00:00:00.000Z',
      to: '2026-05-31T23:59:59.999Z',
      by: 'invalid_dimension',
    });
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('by');
  });
});
