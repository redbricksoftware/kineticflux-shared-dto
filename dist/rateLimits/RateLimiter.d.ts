/**
 * Engine-level contract for rate-limit tracking.
 *
 * Defined in shared-dto so that both `runner/src/engine/` (which uses the no-op
 * default) and `runner/src/worker/` (which supplies the Redis adapter) can import
 * the same type without circular dependencies.
 *
 * This file has NO NestJS / TypeORM imports — it is safe to import from `web/`
 * as a type-only import.
 *
 * Implementations:
 *  - `runner/src/engine/rateLimit.ts`  → NoopRateLimiter (default; no I/O)
 *  - `runner/src/worker/rateLimit.ts`  → RedisRateLimiter (sliding-window via Lua)
 *  - `svc/src/rateLimits/redisRateLimiter.ts` → same Redis adapter, svc copy
 */
import { RateLimitReading } from './RateLimitReading.js';
export interface RateLimiter {
    /**
     * Records one call against `(organizationId, vendor, limitName)` and returns
     * the resulting reading. Each call is a distinct sorted-set member; concurrent
     * calls in the same millisecond are counted separately.
     *
     * Never throws — Redis failures are logged at WARN and a fallback "unknown"
     * reading is returned so connector code is never interrupted by a Redis blip.
     */
    consume(args: {
        organizationId: string;
        vendor: string;
        limitName: string;
    }): Promise<RateLimitReading>;
    /**
     * Read-only view of the current window state. Does NOT record a call.
     * Used by the svc dashboard endpoint (`GET /organizations/:orgId/rate-limits`).
     *
     * Never throws — same fallback contract as `consume()`.
     */
    read(args: {
        organizationId: string;
        vendor: string;
        limitName: string;
    }): Promise<RateLimitReading>;
}
