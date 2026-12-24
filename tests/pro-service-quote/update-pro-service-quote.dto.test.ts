import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { UpdateProServiceQuoteDTO } from '../../src/pro-service-quote/dto/update-pro-service-quote.dto.js';
import { UpdateProServiceQuoteSettingsDTO } from '../../src/pro-service-quote/dto/update-settings.dto.js';
import { UpdateOrgProServiceConfigDTO } from '../../src/pro-service-quote/dto/update-org-pro-service-config.dto.js';

describe('UpdateProServiceQuoteDTO — notes length caps', () => {
  const LIMIT = 10000;
  const underCap = 'a'.repeat(LIMIT);
  const overCap = 'a'.repeat(LIMIT + 1);

  describe('adminNotes', () => {
    it('passes when adminNotes is at the cap (10000 chars)', () => {
      const dto = plainToInstance(UpdateProServiceQuoteDTO, { adminNotes: underCap });
      const errors = validateSync(dto);
      const fieldErrors = errors.filter((e) => e.property === 'adminNotes');
      expect(fieldErrors).toHaveLength(0);
    });

    it('fails when adminNotes exceeds cap (10001 chars)', () => {
      const dto = plainToInstance(UpdateProServiceQuoteDTO, { adminNotes: overCap });
      const errors = validateSync(dto);
      const fieldErrors = errors.filter((e) => e.property === 'adminNotes');
      expect(fieldErrors.length).toBeGreaterThan(0);
    });

    it('passes when adminNotes is omitted (optional field)', () => {
      const dto = plainToInstance(UpdateProServiceQuoteDTO, {});
      const errors = validateSync(dto);
      const fieldErrors = errors.filter((e) => e.property === 'adminNotes');
      expect(fieldErrors).toHaveLength(0);
    });
  });

  describe('orgNotes', () => {
    it('passes when orgNotes is at the cap (10000 chars)', () => {
      const dto = plainToInstance(UpdateProServiceQuoteDTO, { orgNotes: underCap });
      const errors = validateSync(dto);
      const fieldErrors = errors.filter((e) => e.property === 'orgNotes');
      expect(fieldErrors).toHaveLength(0);
    });

    it('fails when orgNotes exceeds cap (10001 chars)', () => {
      const dto = plainToInstance(UpdateProServiceQuoteDTO, { orgNotes: overCap });
      const errors = validateSync(dto);
      const fieldErrors = errors.filter((e) => e.property === 'orgNotes');
      expect(fieldErrors.length).toBeGreaterThan(0);
    });

    it('passes when orgNotes is omitted (optional field)', () => {
      const dto = plainToInstance(UpdateProServiceQuoteDTO, {});
      const errors = validateSync(dto);
      const fieldErrors = errors.filter((e) => e.property === 'orgNotes');
      expect(fieldErrors).toHaveLength(0);
    });
  });
});

// shared-dto-08-F1: @IsNumberString({ no_symbols: true }) rejected decimals like '99.99'
// because it treats the decimal point as a symbol. But the DB column is numeric(10,2).
describe('UpdateOrgProServiceConfigDTO — rate decimal acceptance (shared-dto-08-F1)', () => {
  function validate(payload: Record<string, unknown>) {
    return validateSync(plainToInstance(UpdateOrgProServiceConfigDTO, payload));
  }

  it.each(['99.99', '150.50', '0.01', '1234.56', '100'])('accepts valid rate: %s', (rate) => {
    const errors = validate({ rateLowPerHour: rate, rateHighPerHour: rate });
    expect(errors.filter((e) => e.property === 'rateLowPerHour')).toHaveLength(0);
    expect(errors.filter((e) => e.property === 'rateHighPerHour')).toHaveLength(0);
  });

  it.each(['-10', '1.234', 'abc', '1.2.3'])('rejects invalid rate: %s', (rate) => {
    const errors = validate({ rateLowPerHour: rate });
    expect(errors.filter((e) => e.property === 'rateLowPerHour').length).toBeGreaterThan(0);
  });

  it('passes when both rate fields are omitted (optional)', () => {
    const errors = validate({});
    expect(errors).toHaveLength(0);
  });
});

// DTO-ARCH-009/QUAL-004: the shared-dto-08-F1 fix (RATE_REGEX) was applied to
// the org-config DTO above but missed here — mirror that coverage so this
// regression can't reappear on the platform-settings arm.
describe('UpdateProServiceQuoteSettingsDTO — default rate decimal acceptance (DTO-ARCH-009)', () => {
  function validate(payload: Record<string, unknown>) {
    return validateSync(plainToInstance(UpdateProServiceQuoteSettingsDTO, payload));
  }

  it.each(['99.99', '150.50', '0.01', '1234.56', '100'])('accepts valid default rate: %s', (rate) => {
    const errors = validate({ defaultRateLowPerHour: rate, defaultRateHighPerHour: rate });
    expect(errors.filter((e) => e.property === 'defaultRateLowPerHour')).toHaveLength(0);
    expect(errors.filter((e) => e.property === 'defaultRateHighPerHour')).toHaveLength(0);
  });

  it.each(['-10', '1.234', 'abc', '1.2.3'])('rejects invalid default rate: %s', (rate) => {
    const errors = validate({ defaultRateLowPerHour: rate });
    expect(errors.filter((e) => e.property === 'defaultRateLowPerHour').length).toBeGreaterThan(0);
  });

  it('passes when both default rate fields are omitted (optional)', () => {
    const errors = validate({});
    expect(errors.filter((e) => e.property === 'defaultRateLowPerHour')).toHaveLength(0);
    expect(errors.filter((e) => e.property === 'defaultRateHighPerHour')).toHaveLength(0);
  });
});

describe('UpdateProServiceQuoteSettingsDTO — webhookUrl @MaxLength(500) (N16)', () => {
  function validate(payload: Record<string, unknown>) {
    return validateSync(plainToInstance(UpdateProServiceQuoteSettingsDTO, payload));
  }

  it('accepts a valid https URL within 500 chars', () => {
    const errors = validate({ webhookUrl: 'https://example.com/webhook' });
    expect(errors.filter((e) => e.property === 'webhookUrl')).toHaveLength(0);
  });

  it('rejects a webhookUrl exceeding 500 characters', () => {
    const longUrl = 'https://example.com/' + 'a'.repeat(490);
    const errors = validate({ webhookUrl: longUrl });
    const fieldErrors = errors.filter((e) => e.property === 'webhookUrl');
    expect(fieldErrors.length).toBeGreaterThan(0);
  });

  it('accepts an omitted webhookUrl (optional)', () => {
    const errors = validate({});
    expect(errors.filter((e) => e.property === 'webhookUrl')).toHaveLength(0);
  });
});

it('null clears a setting, and is no error (shared-dto-011-03)', () => {
  const nothing: UpdateProServiceQuoteSettingsDTO = { defaultRateLowPerHour: null, defaultRateHighPerHour: null, webhookUrl: null, webhookSecret: null };
  expect(validateSync(plainToInstance(UpdateProServiceQuoteSettingsDTO, nothing))).toEqual([]);
  const rates: UpdateOrgProServiceConfigDTO = { rateLowPerHour: null, rateHighPerHour: null };
  expect(validateSync(plainToInstance(UpdateOrgProServiceConfigDTO, rates))).toEqual([]);
});
