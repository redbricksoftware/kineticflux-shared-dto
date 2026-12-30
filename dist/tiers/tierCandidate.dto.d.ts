/** One model mapping in a tier-version's ordered candidate list. `provider` is the slug of the vendor in the catalog of the token service. */
export declare class TierCandidateDTO {
    provider: string;
    modelSlug: string;
    config?: Record<string, unknown>;
}
