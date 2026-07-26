import { TierKeyENUM } from '../../src/shared/enums/tierKey.enum.js';
import { ProviderSourceENUM } from '../../src/shared/enums/providerSource.enum.js';
import { CreditGrantSourceENUM } from '../../src/shared/enums/creditGrantSource.enum.js';
import { CreditWaiverReasonENUM } from '../../src/shared/enums/creditWaiverReason.enum.js';

describe('credit enums', () => {
  it('TierKeyENUM has SWIFT/FOCUS/DEEP with key===value', () => {
    expect(TierKeyENUM.FOCUS).toBe('FOCUS');
    expect(Object.values(TierKeyENUM)).toEqual(['SWIFT', 'FOCUS', 'DEEP']);
  });
  it('ProviderSourceENUM distinguishes KF_TIER from BYO from PLATFORM', () => {
    expect(ProviderSourceENUM.KF_TIER).toBe('KF_TIER');
    expect(ProviderSourceENUM.BYO).toBe('BYO');
    expect(ProviderSourceENUM.PLATFORM).toBe('PLATFORM');
    expect(Object.values(ProviderSourceENUM)).toEqual(['KF_TIER', 'BYO', 'PLATFORM']);
  });
  it('CreditGrantSourceENUM covers A-owned sources plus D-added ROLLOVER (C also uses it)', () => {
    expect(Object.values(CreditGrantSourceENUM)).toEqual(['PLAN_ALLOTMENT', 'TOP_UP', 'PROMO', 'ADJUSTMENT', 'ROLLOVER']);
  });
  it('CreditWaiverReasonENUM covers BYO + ASSISTANT', () => {
    expect(CreditWaiverReasonENUM.ASSISTANT).toBe('ASSISTANT');
  });
});
