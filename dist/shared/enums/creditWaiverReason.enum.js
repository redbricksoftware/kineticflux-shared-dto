/**
 * Why a recorded usage event consumed no Flux Credits.
 *
 * Set only on `billable = false` rows, and only from an explicit admin-supplied
 * billing intent — it is never inferred. The three reasons are NOT
 * interchangeable: each answers a different question for a different ledger
 * readout, so folding one into another silently corrupts that readout.
 *
 * - `BYO` — the org's own provider key paid the provider directly. There is
 *   nothing to charge back; the cost is recorded for reporting only.
 * - `ASSISTANT` — bundled Assistant usage, given away as part of the product.
 *   This is the "free/bundled giveaway" bucket.
 * - `PLATFORM_COST_CENTER` — a kineticflux key paid, and the spend is booked to
 *   a PLATFORM cost center rather than to the org on the row. Deliberately
 *   distinct from `ASSISTANT`: this spend is neither free nor bundled, it is a
 *   cost of doing business we chose to absorb (a sales-quote draft the customer
 *   asked us for, a moderation screen the publisher did not request and cannot
 *   influence). Counting it as giveaway would make "how much bundled usage did
 *   we give away" answer a question nobody asked. Distinct from `BYO` too: WE
 *   paid the provider here, so the cost is real spend, not a pass-through.
 */
export var CreditWaiverReasonENUM;
(function (CreditWaiverReasonENUM) {
    CreditWaiverReasonENUM["BYO"] = "BYO";
    CreditWaiverReasonENUM["ASSISTANT"] = "ASSISTANT";
    CreditWaiverReasonENUM["PLATFORM_COST_CENTER"] = "PLATFORM_COST_CENTER";
})(CreditWaiverReasonENUM || (CreditWaiverReasonENUM = {}));
