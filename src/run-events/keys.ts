/**
 * Canonical Redis key constants for the run-events fan-out pipeline. These are
 * the single source of truth shared across packages so the publisher and the
 * subscriber can never drift apart.
 *
 * Pipeline shape:
 *   runner/worker -> XADD -> RUN_EVENTS_STREAM_KEY  (durable stream, consumer groups)
 *   svc bridge    -> XREADGROUP the stream -> PUBLISH RUN_EVENTS_CHANNEL_PREFIX+runId
 *   sse-gateway   -> SUBSCRIBE RUN_EVENTS_CHANNEL_PREFIX+runId  (per-run fan-out)
 */

/** Shared Redis Stream key that carries every run event (all runs, all orgs). */
export const RUN_EVENTS_STREAM_KEY = 'kf:run-events';

/** Prefix for the per-run pub/sub channel: `${prefix}${runId}`. */
export const RUN_EVENTS_CHANNEL_PREFIX = 'kf:run:';

/** Build the per-run pub/sub channel name for a given run id. */
export const runEventsChannel = (runId: string): string =>
  `${RUN_EVENTS_CHANNEL_PREFIX}${runId}`;

/**
 * Pub/sub channel that tells the workers of the cloud that a run is waiting; the message is its priority tier. Only a hint:
 * the database alone decides who runs what, and a worker also looks there from time to time. A lost message costs time,
 * never a run.
 */
export const RUN_WAKE_CHANNEL = 'kf:run-wake';
