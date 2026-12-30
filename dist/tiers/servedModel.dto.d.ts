import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
/**
 * The per-vertex served-model disclosure row for a flow run.
 * Sourced from the usage that svc keeps with the results of the steps. Only ever returned when the
 * org's model-disclosure setting is ON and the caller holds TIER_MODEL_DISCLOSE —
 * endpoints must return opaque/empty otherwise. Provider identity must never reach
 * clients through any other tier surface.
 */
export declare class ServedModelDTO {
    vertexId: string;
    tierKey: TierKeyENUM;
    tierVersion: string;
    servedProvider: string;
    servedModel: string;
}
