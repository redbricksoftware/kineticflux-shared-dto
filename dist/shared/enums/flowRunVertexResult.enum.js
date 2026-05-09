"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VertexResultStatusENUM = void 0;
// Per-vertex terminal status persisted to flow_run_vertex_results. PENDING is
// reserved — no `vertex-pending` event exists in the wire format today; it's
// here so the read-side exhaustive switch is stable when one is added.
// CACHED is split out from SKIPPED even though the wire format uses
// `vertex-skipped` with reason='reused-from-prior-run' — the consumer does the
// translation so dashboard "% reused" is a single SQL filter.
var VertexResultStatusENUM;
(function (VertexResultStatusENUM) {
    VertexResultStatusENUM["PENDING"] = "PENDING";
    VertexResultStatusENUM["BUILDING"] = "BUILDING";
    VertexResultStatusENUM["BUILT"] = "BUILT";
    VertexResultStatusENUM["CACHED"] = "CACHED";
    VertexResultStatusENUM["FAILED"] = "FAILED";
    VertexResultStatusENUM["FAILED_HANDLED"] = "FAILED_HANDLED";
    VertexResultStatusENUM["SKIPPED"] = "SKIPPED";
    VertexResultStatusENUM["TIMED_OUT"] = "TIMED_OUT";
    VertexResultStatusENUM["CANCELLED"] = "CANCELLED";
})(VertexResultStatusENUM || (exports.VertexResultStatusENUM = VertexResultStatusENUM = {}));
