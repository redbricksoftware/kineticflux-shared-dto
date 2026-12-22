/**
 * Dot-separated, outer→inner loop iteration indices — e.g. `'2.0.7'` means
 * iteration 7 of the innermost loop, inside iteration 0 of its parent, inside
 * iteration 2 of the outermost. A single `'3'` is a non-nested loop's
 * iteration 3.
 *
 * A step that runs in the bodies of several loops has item 0 in each of them. Its paths
 * begin with a tag for the loop, `L` and 12 hex digits: `'L0123456789ab.2.0'`. A step in
 * one loop never has a tag, so its paths, and the idempotency keys made of them, stay
 * what they were. Compare whole paths to tell rows apart, and use
 * `loopIterationsOf` for what belongs to the same item, or to sort.
 *
 * Shared by `CreateVertexPayloadDTO`, `FlowRunVertexResult.loopIterationPath`
 * and the RunEvent loop fields so all three writers validate identically.
 */
export const LOOP_ITERATION_PATH_PATTERN = /^(?:L[0-9a-f]{12}\.)?\d+(?:\.\d+)*$/;

/** The iteration indices of a path without the tag of its loop: `'2.0'` for `'L0123456789ab.2.0'`. */
export function loopIterationsOf(path: string): string {
  return path.replace(/^L[0-9a-f]{12}\./, '');
}

/**
 * Hard cap on a serialized `loopIterationPath`, in characters.
 *
 * 256 chars is roughly 85 nesting levels — unreachable in practice (the
 * executor would exhaust itself long before), so this is a bound on malformed
 * or hostile input rather than a limit real flows can hit.
 *
 * Exported because svc must apply the SAME cap to run-events read off the Redis
 * stream, which never pass through `CreateVertexPayloadDTO`'s decorators. It
 * previously hand-mirrored the literal 256, which is exactly the kind of
 * duplicated constant that drifts.
 */
export const LOOP_ITERATION_PATH_MAX_LENGTH = 256;
