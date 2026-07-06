import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { PublishTierRateResponseDTO, TierCreditRateDTO } from '../../src/credit/tierCreditRate.dto.js';
import { TierKeyENUM } from '../../src/shared/enums/tierKey.enum.js';

const publishedRow = {
  id: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
  tierKey: 'DEEP',
  version: '1.0',
  status: 'PUBLISHED',
  provider: 'anthropic',
  modelSlug: 'claude-opus-4-8',
  inPerCredit: 440,
  outPerCredit: 88,
  cacheReadPerCredit: 4400,
  cacheWritePerCredit: 352,
  marginTargetBps: 15000,
  marginFloorBps: 12000,
  computedBlendedMarginBps: 14200,
  modelPriceIdAtPublish: 'a1b2c3d4-5e6f-4a1b-9c2d-3e4f5a6b7c8d',
  notifyTenants: false,
  rateChangeNote: null,
  publishedAt: '2026-07-05T12:00:00.000Z',
  publishedBy: 'admin',
  createdAt: '2026-07-01T00:00:00.000Z',
};

describe('TierCreditRateDTO', () => {
  it('round-trips a PUBLISHED row', async () => {
    const dto = plainToInstance(TierCreditRateDTO, publishedRow);
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.status).toBe('PUBLISHED');
    expect(dto.computedBlendedMarginBps).toBe(14200);
  });

  it('carries modelPriceIdAtPublish (snapshotted model_prices id)', async () => {
    const dto = plainToInstance(TierCreditRateDTO, publishedRow);
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.modelPriceIdAtPublish).toBe('a1b2c3d4-5e6f-4a1b-9c2d-3e4f5a6b7c8d');
  });

  it('accepts a TierKeyENUM value for tierKey', async () => {
    const dto = plainToInstance(TierCreditRateDTO, { ...publishedRow, tierKey: TierKeyENUM.FOCUS });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.tierKey).toBe(TierKeyENUM.FOCUS);
  });

  it('rejects a tierKey that is not a TierKeyENUM member', async () => {
    const dto = plainToInstance(TierCreditRateDTO, { ...publishedRow, tierKey: 'NOT_A_TIER' });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'tierKey')).toBe(true);
  });

  it('round-trips a DRAFT row with null publish fields', async () => {
    const draftRow = {
      ...publishedRow,
      status: 'DRAFT',
      computedBlendedMarginBps: null,
      modelPriceIdAtPublish: null,
      publishedAt: null,
      publishedBy: null,
    };
    const dto = plainToInstance(TierCreditRateDTO, draftRow);
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.publishedAt).toBeNull();
    expect(dto.computedBlendedMarginBps).toBeNull();
    expect(dto.modelPriceIdAtPublish).toBeNull();
  });

  it('rejects a missing id', async () => {
    const { id: _id, ...rest } = publishedRow;
    const dto = plainToInstance(TierCreditRateDTO, rest);
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'id')).toBe(true);
  });
});

describe('PublishTierRateResponseDTO', () => {
  const marginReadout = {
    costPerCreditMicroCents: { input: 2250, output: 11250, cacheRead: 225, cacheWrite: 2812 },
    perTypeMarginBps: { input: 78000, output: 89000, cacheRead: 97700, cacheWrite: 71600 },
    blendedMarginBps: 14200,
    hasPrice: true,
  };

  it('round-trips the composite { rate, marginReadout } publish response', async () => {
    const dto = plainToInstance(PublishTierRateResponseDTO, { rate: publishedRow, marginReadout });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.rate.tierKey).toBe(TierKeyENUM.DEEP);
    expect(dto.rate.modelPriceIdAtPublish).toBe('a1b2c3d4-5e6f-4a1b-9c2d-3e4f5a6b7c8d');
    expect(dto.marginReadout.blendedMarginBps).toBe(14200);
    expect(dto.marginReadout.hasPrice).toBe(true);
  });

  it('flags a nested validation failure (bad tierKey on the rate)', async () => {
    const dto = plainToInstance(PublishTierRateResponseDTO, {
      rate: { ...publishedRow, tierKey: 'NOT_A_TIER' },
      marginReadout,
    });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'rate')).toBe(true);
  });
});
