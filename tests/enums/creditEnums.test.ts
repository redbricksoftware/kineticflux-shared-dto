import { TierKeyENUM } from '../../src/shared/enums/tierKey.enum.js';
import { ProviderSourceENUM } from '../../src/shared/enums/providerSource.enum.js';
import { CreditGrantSourceENUM } from '../../src/shared/enums/creditGrantSource.enum.js';
import { CreditWaiverReasonENUM } from '../../src/shared/enums/creditWaiverReason.enum.js';

describe('credit enums', () => {
  it('TierKeyENUM has SWIFT/FOCUS/DEEP with key===value', () => {
    expect(TierKeyENUM.FOCUS).toBe('FOCUS');
    expect(Object.values(TierKeyENUM)).toEqual(['SWIFT', 'FOCUS', 'DEEP']);
  });
  it('ProviderSourceENUM distinguishes KF_TIER from BYO from PLATFORM from PLATFORM_COST_CENTER', () => {
    expect(ProviderSourceENUM.KF_TIER).toBe('KF_TIER');
    expect(ProviderSourceENUM.BYO).toBe('BYO');
    expect(ProviderSourceENUM.PLATFORM).toBe('PLATFORM');
    expect(ProviderSourceENUM.PLATFORM_COST_CENTER).toBe('PLATFORM_COST_CENTER');
    expect(Object.values(ProviderSourceENUM)).toEqual(['KF_TIER', 'BYO', 'PLATFORM', 'PLATFORM_COST_CENTER']);
  });
  // PLATFORM and PLATFORM_COST_CENTER bill oppositely (charge vs. absorb), so a
  // typo that collapsed one onto the other's VALUE would silently reroute money
  // while every `ProviderSourceENUM.X` reference still compiled.
  it('the two platform arms are distinct values, not aliases', () => {
    expect(ProviderSourceENUM.PLATFORM).not.toBe(ProviderSourceENUM.PLATFORM_COST_CENTER);
  });
  it('CreditGrantSourceENUM covers A-owned sources plus D-added ROLLOVER (C also uses it)', () => {
    expect(Object.values(CreditGrantSourceENUM)).toEqual(['PLAN_ALLOTMENT', 'TOP_UP', 'PROMO', 'ADJUSTMENT', 'ROLLOVER']);
  });
  it('CreditWaiverReasonENUM covers BYO + ASSISTANT + PLATFORM_COST_CENTER', () => {
    expect(CreditWaiverReasonENUM.ASSISTANT).toBe('ASSISTANT');
    expect(CreditWaiverReasonENUM.PLATFORM_COST_CENTER).toBe('PLATFORM_COST_CENTER');
    expect(Object.values(CreditWaiverReasonENUM)).toEqual(['BYO', 'ASSISTANT', 'PLATFORM_COST_CENTER']);
  });
  // token-svc persists both of these as varchar columns. Adding a member longer
  // than the column would make every INSERT of it fail at runtime (PG 22001)
  // while every unit test that never touches a DB stays green — see
  // token-svc migration 1781140000000-usage-events-cost-center-widen.
  it('every persisted member fits token-svc usage_events varchar(32)', () => {
    for (const v of [...Object.values(ProviderSourceENUM), ...Object.values(CreditWaiverReasonENUM)]) {
      expect(v.length).toBeLessThanOrEqual(32);
    }
  });
});
