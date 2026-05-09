"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SLIDING_WINDOW_READ_LUA_SCRIPT = exports.SLIDING_WINDOW_LUA_SCRIPT = void 0;
/**
 * Lua script for the sliding-window rate-limit algorithm.
 *
 * Stored in shared-dto so both `runner/src/worker/rateLimit.ts` (worker-side
 * RedisRateLimiter) and `svc/src/rateLimits/redisRateLimiter.ts` (svc-side copy)
 * EVALSHA-cache the **same** script. If the algorithm ever changes, both adapters
 * pick up the change at the next deploy without drift.
 *
 * Usage (ioredis):
 *   const sha = await redis.script('load', SLIDING_WINDOW_LUA_SCRIPT);
 *   const count = await redis.evalsha(sha, 1, key, nowMs, windowMs, member, ttlSeconds, maxRequests);
 *
 * KEYS:
 *   KEYS[1]  — sorted-set key: `rl:<orgId>:<vendor>:<limitName>` (lowercased)
 *
 * ARGV:
 *   ARGV[1]  — nowMs        — current unix timestamp in milliseconds (string)
 *   ARGV[2]  — windowMs     — window size in milliseconds (windowSeconds * 1000)
 *   ARGV[3]  — member       — unique member value: `<nowMs>:<8-hex-random-suffix>`
 *   ARGV[4]  — ttlSeconds   — key TTL in seconds (windowSeconds * 2)
 *   ARGV[5]  — maxRequests  — vendor-published max (informational; script does NOT block)
 *
 * Returns:
 *   integer — ZCARD after the add, i.e. the number of calls in the trailing
 *             window INCLUDING the current one. The adapter computes utilization.
 *
 * Algorithm:
 *   1. ZREMRANGEBYSCORE removes members older than (nowMs - windowMs).
 *   2. ZADD adds the new member with score = nowMs.
 *   3. ZCARD counts all remaining members.
 *   4. EXPIRE refreshes the TTL so quiet periods don't lose in-flight history.
 *
 * Atomicity: the whole script runs in Redis's single-threaded context — no race
 * between ZREMRANGEBYSCORE and ZADD. Safe under Redis Cluster (single-key).
 *
 * Read-only variant (no ZADD): omit steps 2 and 4; used by `RateLimiter.read()`.
 */
exports.SLIDING_WINDOW_LUA_SCRIPT = `
redis.call('ZREMRANGEBYSCORE', KEYS[1], 0, tonumber(ARGV[1]) - tonumber(ARGV[2]))
redis.call('ZADD', KEYS[1], ARGV[1], ARGV[3])
local count = redis.call('ZCARD', KEYS[1])
redis.call('EXPIRE', KEYS[1], ARGV[4])
return count
`;
/**
 * Read-only variant — counts without recording a call.
 * Used by `RateLimiter.read()` in both the worker and svc adapters.
 *
 * KEYS / ARGV identical to SLIDING_WINDOW_LUA_SCRIPT except ARGV[3] (member)
 * is unused and ARGV[4] (ttlSeconds) is omitted — the read path does not
 * refresh the TTL (a quiet org should let the key expire naturally).
 *
 * Returns: integer — ZCARD after pruning stale members.
 */
exports.SLIDING_WINDOW_READ_LUA_SCRIPT = `
redis.call('ZREMRANGEBYSCORE', KEYS[1], 0, tonumber(ARGV[1]) - tonumber(ARGV[2]))
local count = redis.call('ZCARD', KEYS[1])
return count
`;
