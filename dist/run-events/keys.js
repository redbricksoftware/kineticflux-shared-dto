"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.runEventsChannel = exports.RUN_EVENTS_CHANNEL_PREFIX = exports.RUN_EVENTS_STREAM_KEY = void 0;
/** Shared Redis Stream key that carries every run event (all runs, all orgs). */
exports.RUN_EVENTS_STREAM_KEY = 'kf:run-events';
/** Prefix for the per-run pub/sub channel: `${prefix}${runId}`. */
exports.RUN_EVENTS_CHANNEL_PREFIX = 'kf:run:';
/** Build the per-run pub/sub channel name for a given run id. */
const runEventsChannel = (runId) => `${exports.RUN_EVENTS_CHANNEL_PREFIX}${runId}`;
exports.runEventsChannel = runEventsChannel;
