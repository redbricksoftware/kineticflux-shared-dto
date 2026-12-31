/**
 * Process-level heartbeat payload: the reaper writes one of these into `kf:health:reaper:${id}` in HEALTH_REDIS_URL every
 * 10s with a 30s TTL. Consumed by svc System Health (ReaperProbe). Workers register in the database instead
 * (`runner_v1.workers`).
 *
 * Owned by shared-dto so both runner (producer) and svc (consumer) reference
 * one source of truth, which prevents wire-shape drift (cf. artifact POST bug #48).
 */
export declare class ProcessHeartbeatPayload {
    startedAt: string;
    version: string;
    pid: number;
    instance?: string;
}
