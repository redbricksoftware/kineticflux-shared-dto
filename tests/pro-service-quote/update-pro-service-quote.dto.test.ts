import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { UpdateProServiceQuoteDTO } from '../../src/pro-service-quote/dto/update-pro-service-quote.dto.js';
import { UpdateProServiceQuoteSettingsDTO } from '../../src/pro-service-quote/dto/update-settings.dto.js';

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
