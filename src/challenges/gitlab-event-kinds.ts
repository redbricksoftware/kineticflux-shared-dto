/**
 * GitLab's Job events (the "Job events" checkbox in GitLab's own project
 * webhook settings) deliver `object_kind: "build"` on the wire — NOT "job".
 * Every other multiselect option value below is identical to its wire
 * `object_kind` (push/issue/merge_request/... all match verbatim), so this is
 * the one label/wire-value split. Confirmed against GitLab's webhook events
 * documentation (Job events payload example: `"object_kind": "build"`). The
 * canvas option stays "job" — it matches GitLab's own UI label and is more
 * legible than the internal wire name — and gets mapped to "build" here
 * before the event-type filter compares against `normalize()`'s output.
 */
const EVENT_TYPE_WIRE_VALUE: Record<string, string> = { job: 'build' };

/** The selected options as GitLab names them in `object_kind`. */
export function gitlabEventKinds(selected: readonly unknown[]): unknown[] {
  return selected.map((option) => (typeof option === 'string' ? (EVENT_TYPE_WIRE_VALUE[option] ?? option) : option));
}
