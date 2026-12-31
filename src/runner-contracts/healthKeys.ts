/**
 * The Redis keys that say which reapers live. The runner writes `<prefix>:<id>` with a TTL, and the health page of svc scans
 * for them. Two environments that share one Redis need a prefix each, or each sees the reaper of the other. Without a key
 * nobody would see that it is dead: interrupted runs would stay RUNNING forever. (RES-RUN-11)
 *
 * Workers have none: they register in the database (`runner_v1.workers`).
 */
export const REAPER_HEALTH_KEY_PREFIX = process.env.REAPER_HEALTH_KEY_PREFIX ?? 'kf:health:reaper';
export const REAPER_HEALTH_SCAN_PATTERN = `${REAPER_HEALTH_KEY_PREFIX}:*`;
