import 'reflect-metadata';
import * as CreditIndex from '../../src/credit/index.js';

describe('credit barrel (src/credit/index.ts)', () => {
  it('re-exports every credit DTO class', () => {
    expect(CreditIndex.CreditRateCardDTO).toBeDefined();
    expect(CreditIndex.CreditRateCardItemDTO).toBeDefined();
    expect(CreditIndex.CreditBalanceDTO).toBeDefined();
    expect(CreditIndex.TierCreditRateDTO).toBeDefined();
    expect(CreditIndex.PublishTierRateResponseDTO).toBeDefined();
    expect(CreditIndex.MarginReadoutDTO).toBeDefined();
    expect(CreditIndex.CreditReconciliationRowDTO).toBeDefined();
  });
});
