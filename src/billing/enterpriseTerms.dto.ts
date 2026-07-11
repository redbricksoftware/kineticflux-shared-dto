/** Platform-admin write of Enterprise negotiated terms (mirrors org_credit_policy). */
export interface SetEnterpriseTermsDTO {
  allotmentCredits: string; // whole credits bigint-string
  billingPeriod: 'MONTHLY' | 'QUARTERLY' | 'ANNUALLY';
  billingMode: 'PREPAID' | 'POSTPAID';
  overageCapCredits: string | null;
  negotiatedOverageRateMicroCents: string | null;
  rolloverPercent: number;
  thresholdPercents: number[];
  stripePriceId?: string | null;
}
