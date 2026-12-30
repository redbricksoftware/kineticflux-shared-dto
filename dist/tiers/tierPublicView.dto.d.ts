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
     * Whether a step of this organization can run on it now: at least one candidate is of a provider that the
     * organization allows and that this installation has a key for. A flow with one that is not usable cannot
     * be published, and no run of it starts.
     */
    usable: boolean;
    /**
     * Server-computed EXISTENTIAL aggregate across the candidates that are usable, or across all when none is:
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
