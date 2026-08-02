/**
 * Which meter produced a billed figure in a usage aggregation.
 *
 * - `LLM` — a row in `usage_events`: an LLM call, priced in cents at the
 *   provider/tier rate and (since Flux Credit Core) also charged in credits.
 * - `FLOW_COMPUTE` — a row in `flow_compute_events`: wall-clock flow execution
 *   time, charged in credits only. It has **no cents figure and no model**, so
 *   it cannot appear in a VENDOR- or MODEL-keyed breakdown.
 *
 * Aggregation responses declare the sources they cover in a `sources` field, so
 * a caller can tell "this org spent nothing on flow compute" apart from "this
 * dimension does not measure flow compute". Before credits, a flow-compute-only
 * org read as `$0.00 spent` on every surface — the reason the split exists.
 */
export var UsageSourceENUM;
(function (UsageSourceENUM) {
    UsageSourceENUM["LLM"] = "LLM";
    UsageSourceENUM["FLOW_COMPUTE"] = "FLOW_COMPUTE";
})(UsageSourceENUM || (UsageSourceENUM = {}));
