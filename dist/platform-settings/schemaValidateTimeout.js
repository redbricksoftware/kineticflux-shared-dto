/**
 * FU#13 / RUN-SEC-020 Phase-2 — the platform-wide deadline for one off-thread
 * JSON-Schema compile+validate, stored in the `platform_settings` table.
 *
 * This module is the SINGLE SOURCE OF TRUTH for the key name, the default, and
 * the accepted range. TWO independent readers depend on it and must never
 * drift: svc's `AgentRuntimeService.getSnapshot()` (which puts the resolved
 * value on the on-prem agent's run snapshot) and the runner worker's
 * `readSchemaValidateTimeoutMs` (which reads the row straight off the shared
 * database once per run).
 *
 * Deliberately dependency-free: importing it must never pull TypeORM,
 * class-validator, or @nestjs/swagger into a consumer's graph, so the runner's
 * headless agent CLI can use it as freely as the NestJS service can.
 *
 * Operators change the value with the existing generic admin endpoint:
 *   PUT /admin/platform-settings/schema_validate_timeout_ms   body value: "250"
 * The stored row is NEVER rewritten by a reader — an out-of-range value is
 * clamped at READ time, on every read, on both paths.
 */
/** `platform_settings.key` for this setting. */
export const SCHEMA_VALIDATE_TIMEOUT_MS_SETTING_KEY = 'schema_validate_timeout_ms';
/**
 * Used when the row is absent or unusable. MUST stay equal to the runner's
 * compiled `SCHEMA_VALIDATE_TIMEOUT_MS_DEFAULT`
 * (`runner/src/components/shared/schema-validate/validateWithSchema.ts`) — a
 * divergence would make the "no row configured" case behave differently
 * depending on which host executed the run.
 */
export const SCHEMA_VALIDATE_TIMEOUT_MS_DEFAULT = 100;
/**
 * Floor. Below ~10ms a legitimate compile of a modestly-sized tenant schema
 * starts timing out, converting a working flow into a hard failure — a
 * mis-typed `1` must not be able to break every schema-validating run.
 */
export const SCHEMA_VALIDATE_TIMEOUT_MS_MIN = 10;
/**
 * Ceiling. The deadline is a DoS control (a catastrophic-backtracking pattern
 * pins a worker thread for its whole budget), so an operator must not be able
 * to disable it by setting an effectively-unbounded value.
 */
export const SCHEMA_VALIDATE_TIMEOUT_MS_MAX = 5000;
/**
 * Bound a raw setting value to the accepted range.
 *
 * A non-finite input (NaN from a non-numeric stored value, ±Infinity) is
 * treated as ABSENT and yields the default rather than a bound — "unparseable"
 * is not "extreme", and silently pinning it to 10ms would be a worse failure
 * than falling back to the known-good default. Fractional values are truncated
 * toward zero first, so the result is always an integer.
 */
export function clampSchemaValidateTimeoutMs(value) {
    if (!Number.isFinite(value))
        return SCHEMA_VALIDATE_TIMEOUT_MS_DEFAULT;
    const truncated = Math.trunc(value);
    if (truncated < SCHEMA_VALIDATE_TIMEOUT_MS_MIN)
        return SCHEMA_VALIDATE_TIMEOUT_MS_MIN;
    if (truncated > SCHEMA_VALIDATE_TIMEOUT_MS_MAX)
        return SCHEMA_VALIDATE_TIMEOUT_MS_MAX;
    return truncated;
}
