import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
/**
 * A single PUBLISHED tier/version rate-card row — "1 credit buys N tokens of
 * each type" for one provider+model. All four *PerCredit fields are plain
 * integers on the server (TierCreditRate's columns are `integer`, not
 * `bigint`), so no BIGINT-safe string conversion is needed here (contrast
 * CreditBalanceDTO / CreditReconciliationRowDTO).
 */
export declare class CreditRateCardItemDTO {
    tierKey: TierKeyENUM;
    version: string;
    provider: string;
    modelSlug: string;
    inPerCredit: number;
    outPerCredit: number;
    cacheReadPerCredit: number;
    cacheWritePerCredit: number;
}
/** Public, client-visible rate card — every PUBLISHED tier/version row. */
export declare class CreditRateCardDTO {
    items: CreditRateCardItemDTO[];
}
