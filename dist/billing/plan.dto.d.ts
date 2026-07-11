import type { PlanKeyENUM } from '../shared/enums/planKey.enum.js';
export interface PlanDTO {
    key: PlanKeyENUM;
    displayName: string;
    active: boolean;
    defaultAllotmentCredits: string | null;
    defaultBillingPeriod: 'MONTHLY' | 'QUARTERLY' | 'ANNUALLY';
    defaultBillingMode: 'PREPAID' | 'POSTPAID';
    stripePriceId: string | null;
    trialDays: number | null;
    defaultRolloverPercent: number;
}
