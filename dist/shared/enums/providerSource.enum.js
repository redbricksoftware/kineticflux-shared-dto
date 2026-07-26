/**
 * Which key paid for an LLM call, and therefore how it is billed.
 *
 * - `KF_TIER` — a kineticflux-managed key served via a capability tier. Flux
 *   Credits are charged at the published TIER rate (`tierKey` + `tierVersion`),
 *   not at the provider's actual price.
 * - `BYO` — the org's own provider key. Credits are WAIVED (the org already
 *   paid the provider directly); the actual cost is still recorded for
 *   reporting.
 * - `PLATFORM` — platform-funded usage on a kineticflux key with no tier
 *   pricing applied. Cost is recorded at the provider's ACTUAL price AND Flux
 *   Credits are consumed against it. Distinct from `KF_TIER` (tier-priced, not
 *   actual-priced) and from `BYO` (credits waived).
 */
export var ProviderSourceENUM;
(function (ProviderSourceENUM) {
    ProviderSourceENUM["KF_TIER"] = "KF_TIER";
    ProviderSourceENUM["BYO"] = "BYO";
    ProviderSourceENUM["PLATFORM"] = "PLATFORM";
})(ProviderSourceENUM || (ProviderSourceENUM = {}));
