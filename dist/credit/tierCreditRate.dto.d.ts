/**
 * Admin tier-rate authoring/publish response — mirrors token-svc's
 * `TierCreditRate` entity (create-draft / publish surfaces). `tierKey` and
 * `status` are plain strings on the wire (TierKeyENUM / the token-svc-local
 * TierCreditRateStatusENUM respectively) rather than shared enum types,
 * since the status enum is not shared-dto-owned.
 */
export declare class TierCreditRateDTO {
    id: string;
    tierKey: string;
    version: string;
    status: string;
    provider: string;
    modelSlug: string;
    inPerCredit: number;
    outPerCredit: number;
    cacheReadPerCredit: number;
    cacheWritePerCredit: number;
    marginTargetBps: number;
    marginFloorBps: number;
    computedBlendedMarginBps: number | null;
    notifyTenants: boolean;
    rateChangeNote: string | null;
    publishedAt: string | null;
    publishedBy: string | null;
    createdAt: string;
}
