import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { UpdateCreditPolicyDTO } from '../../src/token-svc/creditPolicy.dto.js';
import { BillingModeENUM } from '../../src/shared/enums/billingMode.enum.js';
import { CreditBillingPeriodENUM } from '../../src/shared/enums/creditBillingPeriod.enum.js';

/**
 * `CreditPolicyDTO` (the GET/PATCH response shape) carries only
 * `@ApiProperty` Swagger metadata — no `class-validator` decorators — so
 * there is nothing to unit-test there beyond what the e2e response-shape
 * assertions in token-svc's credit-policy.e2e-spec.ts already cover.
 * `UpdateCreditPolicyDTO` is the one actually enforced at runtime (it is the
 * PATCH `@Body()` DTO), so it gets the same validation-decorator coverage
 * pattern as `creditCheck.dto.test.ts`.
 */
describe('UpdateCreditPolicyDTO', () => {
  it('an empty body (all fields omitted) passes validation — every field is optional', async () => {
    const dto = plainToInstance(UpdateCreditPolicyDTO, {});
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('a full well-formed body passes validation', async () => {
    const dto = plainToInstance(UpdateCreditPolicyDTO, {
      billingMode: BillingModeENUM.POSTPAID,
      billingPeriod: CreditBillingPeriodENUM.QUARTERLY,
      allotmentCredits: '1000',
      overageCapCredits: '200',
      rolloverPercent: 25,
      negotiatedOverageRateMicroCents: '990000',
      thresholdPercents: [50, 80, 95],
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('overageCapCredits and negotiatedOverageRateMicroCents accept explicit null (clears the field)', async () => {
    const dto = plainToInstance(UpdateCreditPolicyDTO, { overageCapCredits: null, negotiatedOverageRateMicroCents: null });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('rejects an invalid billingMode enum value', async () => {
    const dto = plainToInstance(UpdateCreditPolicyDTO, { billingMode: 'NOT_A_MODE' });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'billingMode')).toBe(true);
  });

  it('rejects an invalid billingPeriod enum value', async () => {
    const dto = plainToInstance(UpdateCreditPolicyDTO, { billingPeriod: 'WEEKLY' });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'billingPeriod')).toBe(true);
  });

  it('rejects a non-numeric allotmentCredits string', async () => {
    const dto = plainToInstance(UpdateCreditPolicyDTO, { allotmentCredits: 'abc' });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'allotmentCredits')).toBe(true);
  });

  it('rejects a negative allotmentCredits string (no_symbols forbids the sign)', async () => {
    const dto = plainToInstance(UpdateCreditPolicyDTO, { allotmentCredits: '-5' });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'allotmentCredits')).toBe(true);
  });

  it('rejects rolloverPercent above 100', async () => {
    const dto = plainToInstance(UpdateCreditPolicyDTO, { rolloverPercent: 101 });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'rolloverPercent')).toBe(true);
  });

  it('rejects rolloverPercent below 0', async () => {
    const dto = plainToInstance(UpdateCreditPolicyDTO, { rolloverPercent: -1 });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'rolloverPercent')).toBe(true);
  });

  it('rejects a non-integer rolloverPercent', async () => {
    const dto = plainToInstance(UpdateCreditPolicyDTO, { rolloverPercent: 12.5 });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'rolloverPercent')).toBe(true);
  });

  it('rejects thresholdPercents containing a value below 1', async () => {
    const dto = plainToInstance(UpdateCreditPolicyDTO, { thresholdPercents: [0, 80] });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'thresholdPercents')).toBe(true);
  });

  it('rejects thresholdPercents containing a value at or above 100 (must stay a strict percent-of-allotment warning, not the limit itself)', async () => {
    const dto = plainToInstance(UpdateCreditPolicyDTO, { thresholdPercents: [80, 100] });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'thresholdPercents')).toBe(true);
  });

  it('rejects a thresholdPercents entry that is not an array', async () => {
    const dto = plainToInstance(UpdateCreditPolicyDTO, { thresholdPercents: 80 });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'thresholdPercents')).toBe(true);
  });
});

describe('UpdateCreditPolicyDTO — explicit null (shared-dto-018-04)', () => {
  it.each(['billingMode', 'billingPeriod', 'allotmentCredits', 'rolloverPercent', 'thresholdPercents'])('rejects null for the non-nullable %s', async (field) => {
    const errors = await validate(plainToInstance(UpdateCreditPolicyDTO, { [field]: null }), { whitelist: true, forbidNonWhitelisted: true });
    expect(errors.map((e) => e.property)).toEqual([field]);
  });

  it.each(['overageCapCredits', 'negotiatedOverageRateMicroCents', 'dailyCutoffCredits', 'weeklyCutoffCredits', 'dailyWarningCredits', 'weeklyWarningCredits'])('still accepts null to clear %s', async (field) => {
    expect(await validate(plainToInstance(UpdateCreditPolicyDTO, { [field]: null }), { whitelist: true, forbidNonWhitelisted: true })).toHaveLength(0);
  });

  it('treats an explicit undefined as omitted', async () => {
    expect(await validate(plainToInstance(UpdateCreditPolicyDTO, { allotmentCredits: undefined, thresholdPercents: undefined }))).toHaveLength(0);
  });
});
