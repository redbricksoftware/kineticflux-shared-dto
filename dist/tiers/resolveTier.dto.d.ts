import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
import { ModelCapabilityDTO } from './modelCapability.dto.js';
/** Runner→svc request needs used for the request-need gate (no credentials on the wire). */
export declare class ResolveTierRequestDTO {
    tierKey: TierKeyENUM;
    versionPin?: string;
    needsTools: boolean;
    needsVision: boolean;
    needsStructuredOutput: boolean;
    estimatedPromptTokens: number;
}
/** One resolved candidate handed to the worker: capabilities + JIT KF credential. */
export declare class ResolvedCandidateDTO {
    provider: string;
    modelSlug: string;
    config: Record<string, unknown>;
    capabilities: ModelCapabilityDTO;
    /** Discriminated LLM credential (api_key | aws). Redacted everywhere but the worker call boundary. */
    credential: Record<string, unknown>;
}
export declare class ResolveTierResponseDTO {
    tierKey: TierKeyENUM;
    tierVersion: string;
    candidates: ResolvedCandidateDTO[];
}
