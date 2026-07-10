import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
import { CapabilityFloorDTO } from './capabilityFloor.dto.js';
import { SlaProfileDTO } from './slaProfile.dto.js';
import { TierCandidateDTO } from './tierCandidate.dto.js';
export type TierRoutingStatus = 'DRAFT' | 'PUBLISHED' | 'RETIRED';
/** The routing half of a tier-version (read model). */
export declare class TierRoutingViewDTO {
    tierKey: TierKeyENUM;
    version: string;
    status: TierRoutingStatus;
    candidates: TierCandidateDTO[];
    capabilityFloor: CapabilityFloorDTO;
    slaProfile: SlaProfileDTO;
}
