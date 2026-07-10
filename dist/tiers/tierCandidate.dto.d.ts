/** One model mapping in a tier-version's ordered candidate list. `provider` === the token-svc Llm.slug. */
export declare class TierCandidateDTO {
    provider: string;
    modelSlug: string;
    config?: Record<string, unknown>;
}
