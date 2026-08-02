import { BillingModeENUM } from '../shared/enums/billingMode.enum.js';
import { CreditCapWindowENUM } from '../shared/enums/creditCapWindow.enum.js';
import { TokenBudgetBlockerENUM } from '../shared/enums/tokenBudgetBlocker.enum.js';
/**
 * Credit-denominated verdict (Flux D Task 5, `CreditGateService.creditVerdict`).
 * All bigint quantities are stringified at the response boundary, mirroring
 * `CreditBalanceDTO` (../credit/creditBalance.dto.ts). `remainingCredits` may
 * be a negative string once postpaid spend runs into the overage cap.
 */
export declare class CreditVerdictDTO {
    configured: boolean;
    canProceed: boolean;
    blockedBy: TokenBudgetBlockerENUM | null;
    boundWindow?: CreditCapWindowENUM | null;
    billingMode: BillingModeENUM;
    allotmentCredits: string;
    grantedCredits: string;
    spentCredits: string;
    remainingCredits: string;
    overageCapCredits: string | null;
    effectiveLimitCredits: string;
}
