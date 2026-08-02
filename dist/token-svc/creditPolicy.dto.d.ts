import { BillingModeENUM } from '../shared/enums/billingMode.enum.js';
import { CreditBillingPeriodENUM } from '../shared/enums/creditBillingPeriod.enum.js';
/**
 * GET response for an org's effective credit policy (Flux D Task 4's
 * `CreditPolicyService.getForOrg` — returns the built-in default shape when
 * no `org_credit_policy` row exists yet, so this DTO always resolves).
 */
export declare class CreditPolicyDTO {
    orgId: string;
    billingMode: BillingModeENUM;
    billingPeriod: CreditBillingPeriodENUM;
    allotmentCredits: string;
    overageCapCredits: string | null;
    rolloverPercent: number;
    thresholdPercents: number[];
    negotiatedOverageRateMicroCents: string | null;
    dailyCutoffCredits?: string | null;
    weeklyCutoffCredits?: string | null;
    dailyWarningCredits?: string | null;
    weeklyWarningCredits?: string | null;
}
/**
 * PATCH body for `CreditPolicyService.upsert` — a partial merge onto the
 * existing (or default) policy row. Field split (Flux D Task 9, svc proxy
 * RBAC): the billing-terms fields are PLATFORM_ADMIN-only; `thresholdPercents`
 * alone is ORG_BUDGET_MANAGE. token-svc itself enforces no RBAC split — it is
 * reached only via the admin key, so the split is svc's job at the proxy
 * layer.
 */
export declare class UpdateCreditPolicyDTO {
    billingMode?: BillingModeENUM;
    billingPeriod?: CreditBillingPeriodENUM;
    allotmentCredits?: string;
    overageCapCredits?: string | null;
    rolloverPercent?: number;
    negotiatedOverageRateMicroCents?: string | null;
    thresholdPercents?: number[];
    dailyCutoffCredits?: string | null;
    weeklyCutoffCredits?: string | null;
    dailyWarningCredits?: string | null;
    weeklyWarningCredits?: string | null;
}
