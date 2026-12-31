/**
 * The Redis keys that say which processes live. The runner writes `<prefix>:<id>` with a TTL, and the health page of
 * svc scans for them. Two environments that share one Redis need a prefix each, or each counts the workers of the other.
 */
export declare const WORKER_HEALTH_KEY_PREFIX: string;
export declare const WORKER_HEALTH_SCAN_PATTERN: string;
/**
 * The reaper has a prefix of its own, because svc counts the keys of the workers as the size of the pool. Without a key
 * nobody would see that it is dead: interrupted runs would stay RUNNING forever. (RES-RUN-11)
 */
export declare const REAPER_HEALTH_KEY_PREFIX: string;
export declare const REAPER_HEALTH_SCAN_PATTERN: string;
