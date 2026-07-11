import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreditVerdictDTO } from '../../src/token-svc/creditCheck.dto.js';
import { BillingModeENUM } from '../../src/shared/enums/billingMode.enum.js';

function wellFormed(overrides: Partial<Record<keyof CreditVerdictDTO, unknown>> = {}) {
  return {
    configured: true,
    canProceed: true,
    blockedBy: null,
    billingMode: BillingModeENUM.PREPAID,
    allotmentCredits: '1000',
    grantedCredits: '1000',
    spentCredits: '250',
    remainingCredits: '750',
    overageCapCredits: null,
    effectiveLimitCredits: '1000',
    ...overrides,
  };
}

describe('CreditVerdictDTO', () => {
  it('well-formed prepaid verdict (BIGINT-safe decimal strings) passes validation', async () => {
    const dto = plainToInstance(CreditVerdictDTO, wellFormed());
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  // Postpaid overage: allotment 100 / spend 110 -> remainingCredits "-10"
  // with canProceed still true (110 < effectiveLimitCredits 120). This is
  // the state the field's doc comment calls out and the case the original
  // `IsNumberString({ no_symbols: true })` validator wrongly rejected.
  it('remainingCredits accepts a negative stringified bigint (postpaid overage)', async () => {
    const dto = plainToInstance(
      CreditVerdictDTO,
      wellFormed({
        billingMode: BillingModeENUM.POSTPAID,
        grantedCredits: '100',
        spentCredits: '110',
        remainingCredits: '-10',
        overageCapCredits: '20',
        effectiveLimitCredits: '120',
      }),
    );
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('remainingCredits rejects a non-numeric string', async () => {
    const dto = plainToInstance(CreditVerdictDTO, wellFormed({ remainingCredits: 'abc' }));
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'remainingCredits')).toBe(true);
  });

  it('remainingCredits rejects a bare sign with no digits', async () => {
    const dto = plainToInstance(CreditVerdictDTO, wellFormed({ remainingCredits: '-' }));
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'remainingCredits')).toBe(true);
  });

  it('remainingCredits rejects a missing value', async () => {
    const payload = wellFormed() as Record<string, unknown>;
    delete payload.remainingCredits;
    const dto = plainToInstance(CreditVerdictDTO, payload);
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'remainingCredits')).toBe(true);
  });

  // The other bigint-string fields stay never-negative by design (no_symbols
  // is correct there) — spentCredits going negative would be a real bug.
  it('spentCredits still rejects a negative stringified bigint', async () => {
    const dto = plainToInstance(CreditVerdictDTO, wellFormed({ spentCredits: '-1' }));
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'spentCredits')).toBe(true);
  });

  it('overageCapCredits accepts null (prepaid, no overage)', async () => {
    const dto = plainToInstance(CreditVerdictDTO, wellFormed({ overageCapCredits: null }));
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });
});
