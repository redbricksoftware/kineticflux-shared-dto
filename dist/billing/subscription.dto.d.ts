import type { PlanKeyENUM } from '../shared/enums/planKey.enum.js';
import type { SubscriptionStatusENUM } from '../shared/enums/subscriptionStatus.enum.js';
/** The org's current subscription, as rendered on the Billing settings page. */
export interface SubscriptionDTO {
    planKey: PlanKeyENUM;
    status: SubscriptionStatusENUM;
    trialEndsAt: string | null;
    graceEndsAt: string | null;
    canceledAt: string | null;
    cancelAtPeriodEnd: boolean;
    currentPeriodStart: string | null;
    currentPeriodEnd: string | null;
    /** Enterprise negotiated terms, read-only for the org (null for Team). */
    enterpriseTerms: {
        allotmentCredits: string;
        billingPeriod: 'MONTHLY' | 'QUARTERLY' | 'ANNUALLY';
        overageCapCredits: string | null;
        negotiatedOverageRateMicroCents: string | null;
        rolloverPercent: number;
    } | null;
}
