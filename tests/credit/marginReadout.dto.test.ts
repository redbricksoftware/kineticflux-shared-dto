import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { MarginReadoutDTO } from '../../src/credit/marginReadout.dto.js';

const priced = {
  costPerCreditMicroCents: { input: 2250, output: 11250, cacheRead: 225, cacheWrite: 2812 },
  perTypeMarginBps: { input: 78000, output: 89000, cacheRead: 97700, cacheWrite: 71600 },
  blendedMarginBps: 14200,
  hasPrice: true,
};

describe('MarginReadoutDTO', () => {
  it('round-trips a priced readout with nested breakdown objects', async () => {
    const dto = plainToInstance(MarginReadoutDTO, priced);
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.costPerCreditMicroCents.input).toBe(2250);
    expect(dto.perTypeMarginBps.cacheWrite).toBe(71600);
  });

  it('round-trips the unpriced (hasPrice:false) zeroed shape', async () => {
    const unpriced = {
      hasPrice: false,
      costPerCreditMicroCents: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      perTypeMarginBps: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      blendedMarginBps: 0,
    };
    const dto = plainToInstance(MarginReadoutDTO, unpriced);
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.hasPrice).toBe(false);
  });

  it('rejects a non-boolean hasPrice', async () => {
    const dto = plainToInstance(MarginReadoutDTO, { ...priced, hasPrice: 'yes' });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'hasPrice')).toBe(true);
  });
});
