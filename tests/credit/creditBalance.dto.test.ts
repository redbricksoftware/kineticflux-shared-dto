import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreditBalanceDTO } from '../../src/credit/creditBalance.dto.js';

describe('CreditBalanceDTO', () => {
  it('well-formed balance (BIGINT-safe decimal strings) passes validation', async () => {
    const dto = plainToInstance(CreditBalanceDTO, {
      grantedCredits: '1000',
      spentMicro: '250000000',
      spentCredits: '250',
      remainingCredits: '750',
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('rejects a non-string (number) grantedCredits', async () => {
    const dto = plainToInstance(CreditBalanceDTO, {
      grantedCredits: 1000,
      spentMicro: '250000000',
      spentCredits: '250',
      remainingCredits: '750',
    });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'grantedCredits')).toBe(true);
  });

  it('rejects a missing remainingCredits', async () => {
    const dto = plainToInstance(CreditBalanceDTO, {
      grantedCredits: '1000',
      spentMicro: '250000000',
      spentCredits: '250',
    });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'remainingCredits')).toBe(true);
  });
});
