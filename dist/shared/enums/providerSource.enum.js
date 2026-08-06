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
 * - `PLATFORM_COST_CENTER` — platform-funded, like `PLATFORM`, but the spend is
 *   absorbed by a platform cost center instead of recovered from the org on the
 *   row. Cost is recorded at the provider's ACTUAL price and NO credits are
 *   consumed (`waivedReason = PLATFORM_COST_CENTER`).
 *
 * ── Why PLATFORM_COST_CENTER is its own member ────────────────────────────
 * Funding and recovery are two facts, not one. `PLATFORM` already means "our key
 * paid AND we recover it from the org", and it is implemented that way — so it
 * cannot also carry "our key paid and we eat it" without the reader having to
 * consult a second field to know which. Two members keep the arm that charges
 * and the arm that does not textually distinguishable at every call site, in the
 * ledger at rest, and in a `GROUP BY provider_source` readout.
 *
 * The paired `CreditWaiverReasonENUM.PLATFORM_COST_CENTER` is not redundant with
 * this: this member says who paid the provider, that one says why no credits
 * were consumed. Keeping them separable is what lets a future arm fund from the
 * platform and waive for some other reason without either field lying.
 */
export var ProviderSourceENUM;
(function (ProviderSourceENUM) {
    ProviderSourceENUM["KF_TIER"] = "KF_TIER";
    ProviderSourceENUM["BYO"] = "BYO";
    ProviderSourceENUM["PLATFORM"] = "PLATFORM";
    ProviderSourceENUM["PLATFORM_COST_CENTER"] = "PLATFORM_COST_CENTER";
})(ProviderSourceENUM || (ProviderSourceENUM = {}));
