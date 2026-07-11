import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
import { ModelCapabilityDTO } from './modelCapability.dto.js';
import { SlaProfileDTO } from './slaProfile.dto.js';
/**
 * The org-member-facing (FLOW_READ) view of a PUBLISHED tier-version.
 * It deliberately EXCLUDES candidates/provider identity, which is disclosure-gated
 * (opaque tier badges) — do not add provider fields here.
 */
export declare class TierPublicViewDTO {
    tierKey: TierKeyENUM;
    version: string;
    /**
     * Server-computed EXISTENTIAL aggregate across the tier-version's published candidates:
     * each supportsX flag is true iff at least one candidate supports X, and maxContextTokens
     * is the max across candidates. Matches the publish-gate and runtime resolveTier semantics.
     * Provider identity is still deliberately excluded.
     */
    servableCapabilities: ModelCapabilityDTO;
    slaProfile: SlaProfileDTO;
}
export declare class TierPublicListDTO {
    items: TierPublicViewDTO[];
    nextCursor: string | null;
}
