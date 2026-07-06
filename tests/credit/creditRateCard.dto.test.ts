import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreditRateCardDTO, CreditRateCardItemDTO } from '../../src/credit/creditRateCard.dto.js';
import { TierKeyENUM } from '../../src/shared/enums/tierKey.enum.js';

const validItem = {
  tierKey: 'DEEP',
  version: '1.0',
  provider: 'anthropic',
  modelSlug: 'claude-opus-4-8',
  inPerCredit: 440,
  outPerCredit: 88,
  cacheReadPerCredit: 4400,
  cacheWritePerCredit: 352,
};

describe('CreditRateCardItemDTO', () => {
  it('well-formed item passes validation', async () => {
    const item = plainToInstance(CreditRateCardItemDTO, validItem);
    const errors = await validate(item);
    expect(errors).toHaveLength(0);
  });

  it('rejects a non-numeric inPerCredit', async () => {
    const item = plainToInstance(CreditRateCardItemDTO, { ...validItem, inPerCredit: 'not-a-number' });
    const errors = await validate(item);
    expect(errors.some((e) => e.property === 'inPerCredit')).toBe(true);
  });

  it('accepts a TierKeyENUM value for tierKey', async () => {
    const item = plainToInstance(CreditRateCardItemDTO, { ...validItem, tierKey: TierKeyENUM.SWIFT });
    const errors = await validate(item);
    expect(errors).toHaveLength(0);
    expect(item.tierKey).toBe(TierKeyENUM.SWIFT);
  });

  it('rejects a tierKey that is not a TierKeyENUM member', async () => {
    const item = plainToInstance(CreditRateCardItemDTO, { ...validItem, tierKey: 'NOT_A_TIER' });
    const errors = await validate(item);
    expect(errors.some((e) => e.property === 'tierKey')).toBe(true);
  });
});

describe('CreditRateCardDTO', () => {
  it('round-trips a list of published rate-card rows', async () => {
    const dto = plainToInstance(CreditRateCardDTO, { items: [validItem] });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.items).toHaveLength(1);
    expect(dto.items[0].tierKey).toBe('DEEP');
  });

  it('rejects items that is not an array', async () => {
    const dto = plainToInstance(CreditRateCardDTO, { items: { foo: 'bar' } });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'items')).toBe(true);
  });
});
