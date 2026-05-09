// Per-vertex terminal status persisted to flow_run_vertex_results. PENDING is
// reserved — no `vertex-pending` event exists in the wire format today; it's
// here so the read-side exhaustive switch is stable when one is added.
// CACHED is split out from SKIPPED even though the wire format uses
// `vertex-skipped` with reason='reused-from-prior-run' — the consumer does the
// translation so dashboard "% reused" is a single SQL filter.
export enum VertexResultStatusENUM {
  PENDING = 'PENDING',
  BUILDING = 'BUILDING',
  BUILT = 'BUILT',
  CACHED = 'CACHED',
  FAILED = 'FAILED',
  FAILED_HANDLED = 'FAILED_HANDLED',
  SKIPPED = 'SKIPPED',
  TIMED_OUT = 'TIMED_OUT',
  CANCELLED = 'CANCELLED',
}
