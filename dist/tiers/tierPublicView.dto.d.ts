import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
import { CapabilityFloorDTO } from './capabilityFloor.dto.js';
import { SlaProfileDTO } from './slaProfile.dto.js';
/**
 * The org-member-facing (FLOW_READ) view of a PUBLISHED tier-version.
 * It deliberately EXCLUDES candidates/provider identity, which is disclosure-gated
 * (opaque tier badges) — do not add provider fields here.
 */
export declare class TierPublicViewDTO {
    tierKey: TierKeyENUM;
    version: string;
    capabilityFloor: CapabilityFloorDTO;
    slaProfile: SlaProfileDTO;
}
export declare class TierPublicListDTO {
    items: TierPublicViewDTO[];
    nextCursor: string | null;
}
