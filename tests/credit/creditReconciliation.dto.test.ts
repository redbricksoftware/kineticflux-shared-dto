import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreditReconciliationRowDTO } from '../../src/credit/creditReconciliation.dto.js';

const row = {
  key: 'DEEP',
  creditsMicro: '125000000',
  costCents: '98',
  revenueMicroCents: '1237500',
  realizedMarginBps: 14200,
};

describe('CreditReconciliationRowDTO', () => {
  it('well-formed row (grouped by tier) passes validation', async () => {
    const dto = plainToInstance(CreditReconciliationRowDTO, row);
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('round-trips an array of rows (the recon endpoint returns a bare array)', async () => {
    const dtos = plainToInstance(CreditReconciliationRowDTO, [row, { ...row, key: 'FOCUS' }]);
    expect(dtos).toHaveLength(2);
    for (const dto of dtos) {
      const errors = await validate(dto);
      expect(errors).toHaveLength(0);
    }
  });

  it('has the number of events whose cost is unknown, which an older token-svc leaves out (D100)', async () => {
    expect(await validate(plainToInstance(CreditReconciliationRowDTO, { ...row, unknownCostEventCount: 2 }))).toHaveLength(0);
    expect(await validate(plainToInstance(CreditReconciliationRowDTO, { ...row, unknownCostEventCount: -1 }))).toHaveLength(1);
  });

  it('rejects a non-numeric-string creditsMicro', async () => {
    const dto = plainToInstance(CreditReconciliationRowDTO, { ...row, creditsMicro: 'abc' });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'creditsMicro')).toBe(true);
  });
});
