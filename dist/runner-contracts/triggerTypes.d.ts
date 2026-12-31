/** The queue for polls of triggers. */
export declare const TRIGGER_POLL_QUEUE = "trigger-poll";
export interface TriggerPollConfig {
    vendor: string;
    componentName: string;
    config: Record<string, unknown>;
}
export interface PollMessage {
    id: string;
    body: unknown;
    metadata?: Record<string, string>;
    /** How often the source has delivered this message, this time included. */
    deliveries?: number;
    /**
     * After how many deliveries the source moves the message to a dead-letter
     * queue: Infinity when it never does, undefined when that cannot be read.
     * A function, because it costs a request and only matters for a message in
     * trouble. Callable until the poll function returns.
     */
    deliveryLimit?: () => Promise<number | undefined>;
}
export interface PollResult {
    messages: PollMessage[];
    nextCursor?: string;
}
/**
 * DELIVERY GUARANTEE OF THE POLLING FRAMEWORK: at-least-once (RUN-BUG-021).
 *
 * A message must not leave its source before the flow run it is owed exists.
 * There are two kinds of source, and each has one way to honour that:
 *
 *  - Sources that delete or acknowledge messages (SQS, Pub/Sub) hand every
 *    message to `PollOptions.onMessage`, await it, and acknowledge ONLY the
 *    messages whose call resolved. They return `{ messages: [] }`, and may
 *    return a `nextCursor` as a note to the next poll: it is no position, so it
 *    is saved even if a message failed. A message
 *    whose call rejected is left alone: its lease runs out and the broker
 *    redelivers it, or moves it to the dead-letter queue the customer set up.
 *    Use `deliverMessages` (./deliver.ts) for the loop.
 *  - Sources read through a cursor return `messages` and `nextCursor`. The
 *    dispatcher (svc `triggerPollScheduler`) saves the cursor only after every
 *    message has its run. Nothing may be acknowledged inside such a poll.
 *
 * Redelivery is normal: after a crash between the run and the acknowledgement,
 * the same message comes back. `PollMessage.id` must therefore be the source's
 * own stable id, because the dispatcher recognises the second delivery by it.
 */
/**
 * Options threaded into every poll invocation by the poll-loop dispatcher.
 * `signal` aborts an in-flight poll when the run is cancelled / times out or
 * the agent/worker is shutting down — long-poll SDK calls (e.g. SQS
 * WaitTimeSeconds=20) MUST forward it to their underlying client so a cancel
 * does not block for the full long-poll window. It must NOT be forwarded to the
 * acknowledgement: those runs exist already.
 * (audit: prod-review-runner-svc-2026-05-28.md polling/types.ts:18)
 */
export interface PollOptions {
    signal: AbortSignal;
    cursor?: string;
    /**
     * Durable-ingest callback, the same contract as `StreamOptions.onMessage`. It
     * resolves only when the message has its flow run (new or from an earlier
     * delivery). A rejection means "not ingested": do not acknowledge.
     *
     * A rejection whose `stopBatch` is true means that no message can get a run at
     * the moment. Stop, and give back this message and the rest at once.
     *
     * Required on purpose. A dispatcher that does not supply it cannot run a
     * broker-backed trigger without losing messages, so it must fail to compile.
     */
    onMessage: (msg: PollMessage) => Promise<void>;
    /**
     * A message that was received and not handed over: it is too large for this process, at any
     * delivery, or the poll ended before its turn, also because `signal` was aborted. Either way
     * it has used up a delivery attempt. `message` has no body, and `reason` is a sentence for
     * the user. The trigger does not acknowledge it: it stays in its source until the source
     * gives up on it.
     */
    onNotHandedOver: (msg: PollMessage, reason: string) => Promise<void>;
    /**
     * How long after its start the poll may ask for further messages, in ms. A message may have to
     * wait for memory, and one that still waits when `signal` ends the poll has lost a delivery
     * attempt. In its queue it loses nothing, and the next poll takes it. So the dispatcher, who
     * sets the deadline, leaves time for those that were received.
     */
    receiveForMs: number;
    /**
     * Receive a message only when the one before is done. Set for a while after a
     * batch had to be given back: every message received uses up one of its
     * delivery attempts, so the next interruption shall cost one and not ten.
     */
    oneAtATime?: boolean;
    /**
     * How long an empty source may be waited on, in seconds. The dispatcher gives an
     * organization few polls at a time, so with many quiet sources each has to be
     * short for all of them to get a turn. Without it: the source's own default.
     */
    maxWaitSeconds?: number;
}
export type PollFunction = (config: TriggerPollConfig, creds: unknown, opts: PollOptions) => Promise<PollResult>;
/**
 * Message shape is shared with the polling framework — id, body, metadata.
 * Streaming triggers feed the same per-message dedup+enqueue ingest path.
 */
export type StreamMessage = PollMessage;
export interface StreamOptions {
    /** Aborts the session on shutdown / trigger teardown. */
    signal: AbortSignal;
    /**
     * Durable-ingest callback. MUST be awaited per message; it resolves only
     * when the message has been dedup-checked and its flow run enqueued. A
     * rejection means "not ingested" — the implementation must NOT advance
     * offsets (or the vendor equivalent) past this message.
     */
    onMessage: (msg: StreamMessage) => Promise<void>;
    /**
     * A message that is too large for this process, without its body, and a sentence for the
     * user. A stream cannot go past a message and leave it behind for later, so this MUST
     * resolve only when the position of the message is recorded where the user finds it.
     * After a rejection, or without this callback, the offset stays.
     */
    onRefused?: (msg: StreamMessage, reason: string) => Promise<void>;
}
export interface StreamSession {
    /** Graceful teardown: leave group, disconnect, release sockets. Idempotent. */
    stop(): Promise<void>;
    /**
     * Session-health promise: resolves after a graceful stop(); rejects when
     * the session dies unexpectedly (e.g. kafkajs CRASH on a non-retriable
     * error). The owning runtime awaits this to drive restart-with-backoff.
     */
    done: Promise<void>;
}
/**
 * Contract for streaming (push-model) triggers — connection-oriented vendors
 * (Kafka today) that hold a long-lived session instead of stateless polls.
 * `TriggerPollConfig` is reused as the config carrier so registration and
 * dispatch mirror the polling registry exactly (`vendor.componentName` keys).
 */
export type StreamFunction = (config: TriggerPollConfig, creds: unknown, opts: StreamOptions) => Promise<StreamSession>;
