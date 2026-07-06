/**
 * Org credit balance (grants − spent, floored). All four fields are `bigint`
 * micro-credit/credit quantities on the server (`CreditLedgerService`) —
 * stringified at the response boundary the same way token-svc's money
 * fields are (see cost/usageRollup.dto.ts).
 */
export declare class CreditBalanceDTO {
    grantedCredits: string;
    spentMicro: string;
    spentCredits: string;
    remainingCredits: string;
}
