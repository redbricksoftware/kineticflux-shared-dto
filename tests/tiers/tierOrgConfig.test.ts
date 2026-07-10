import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { UpdateTierOrgConfigDTO, TierOrgConfigViewDTO } from '../../src/tiers/tierOrgConfig.entity.js';

describe('TierOrgConfig DTOs', () => {
  it('UpdateTierOrgConfigDTO accepts a well-formed patch', () => {
    const dto = plainToInstance(UpdateTierOrgConfigDTO, {
      providerAllowlist: ['anthropic', 'openai'],
      modelDisclosure: true,
    });
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('UpdateTierOrgConfigDTO accepts an empty allowlist (means all providers eligible)', () => {
    const dto = plainToInstance(UpdateTierOrgConfigDTO, { providerAllowlist: [] });
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('UpdateTierOrgConfigDTO accepts a partial patch (both fields optional)', () => {
    const dto = plainToInstance(UpdateTierOrgConfigDTO, {});
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('UpdateTierOrgConfigDTO rejects a non-string allowlist entry', () => {
    const bad = plainToInstance(UpdateTierOrgConfigDTO, { providerAllowlist: [42] });
    expect(validateSync(bad).length).toBeGreaterThan(0);
  });

  it('UpdateTierOrgConfigDTO rejects a non-boolean modelDisclosure', () => {
    const bad = plainToInstance(UpdateTierOrgConfigDTO, { modelDisclosure: 'yes' });
    expect(validateSync(bad).length).toBeGreaterThan(0);
  });

  it('TierOrgConfigViewDTO round-trips the resolved shape', () => {
    const view = plainToInstance(TierOrgConfigViewDTO, {
      providerAllowlist: ['anthropic'],
      modelDisclosure: false,
      updatedAt: '2026-07-09T00:00:00.000Z',
    });
    expect(view.providerAllowlist).toEqual(['anthropic']);
    expect(view.modelDisclosure).toBe(false);
    expect(view.updatedAt).toBe('2026-07-09T00:00:00.000Z');
  });
});
