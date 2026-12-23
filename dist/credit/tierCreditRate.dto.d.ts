import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
import { MarginReadoutDTO } from './marginReadout.dto.js';
/**
 * Admin tier-rate authoring/publish response — mirrors token-svc's
 * `TierCreditRate` entity (create-draft / publish surfaces). `tierKey` is
 * the shared `TierKeyENUM`; `status` stays a plain string on the wire (the
 * token-svc-local `TierCreditRateStatusENUM` is not shared-dto-owned).
 */
export declare class TierCreditRateDTO {
    id: string;
    tierKey: TierKeyENUM;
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
    modelPriceIdAtPublish: string | null;
    notifyTenants: boolean;
    rateChangeNote: string | null;
    publishedAt: string | null;
    publishedBy: string | null;
    createdAt: string;
    revision?: number;
}
/**
 * Response of POST /admin/credit/tier-rates/:id/publish — the freshly-published
 * rate row plus the margin readout snapshotted at publish (see
 * admin-credit-pricing.controller.ts `publishTierRate`, which returns
 * `{ rate, marginReadout }`).
 */
export declare class PublishTierRateResponseDTO {
    rate: TierCreditRateDTO;
    marginReadout: MarginReadoutDTO;
}
