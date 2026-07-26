/**
 * FU#13: the schema-validate deadline is a platform-wide DB setting read by
 * BOTH svc (agent snapshot assembly) and the runner worker (direct DB read).
 * The key name, default, and bounds live here so the two readers can never
 * drift apart, and the clamp is shared so an out-of-range stored value is
 * bounded identically on both paths.
 */
import {
  SCHEMA_VALIDATE_TIMEOUT_MS_SETTING_KEY,
  SCHEMA_VALIDATE_TIMEOUT_MS_DEFAULT,
  SCHEMA_VALIDATE_TIMEOUT_MS_MIN,
  SCHEMA_VALIDATE_TIMEOUT_MS_MAX,
  clampSchemaValidateTimeoutMs,
} from '../../src/platform-settings/schemaValidateTimeout.js';

describe('schema-validate timeout setting constants', () => {
  it('names the platform_settings key exactly', () => {
    expect(SCHEMA_VALIDATE_TIMEOUT_MS_SETTING_KEY).toBe('schema_validate_timeout_ms');
  });

  it('defaults to 100ms — must equal the runner compiled default', () => {
    expect(SCHEMA_VALIDATE_TIMEOUT_MS_DEFAULT).toBe(100);
  });

  it('bounds the range to [10, 5000]', () => {
    expect(SCHEMA_VALIDATE_TIMEOUT_MS_MIN).toBe(10);
    expect(SCHEMA_VALIDATE_TIMEOUT_MS_MAX).toBe(5000);
  });
});

describe('clampSchemaValidateTimeoutMs', () => {
  it('passes an in-range value through unchanged', () => {
    expect(clampSchemaValidateTimeoutMs(250)).toBe(250);
  });

  it('passes each bound through unchanged', () => {
    expect(clampSchemaValidateTimeoutMs(10)).toBe(10);
    expect(clampSchemaValidateTimeoutMs(5000)).toBe(5000);
  });

  it('raises a below-min value to the min', () => {
    expect(clampSchemaValidateTimeoutMs(9)).toBe(10);
    expect(clampSchemaValidateTimeoutMs(0)).toBe(10);
    expect(clampSchemaValidateTimeoutMs(-1000)).toBe(10);
  });

  it('lowers an above-max value to the max', () => {
    expect(clampSchemaValidateTimeoutMs(5001)).toBe(5000);
    expect(clampSchemaValidateTimeoutMs(10_000_000)).toBe(5000);
  });

  it('truncates a fractional value toward zero before bounding', () => {
    expect(clampSchemaValidateTimeoutMs(250.9)).toBe(250);
  });

  it('treats a non-finite value as absent and returns the DEFAULT', () => {
    expect(clampSchemaValidateTimeoutMs(Number.NaN)).toBe(100);
    expect(clampSchemaValidateTimeoutMs(Number.POSITIVE_INFINITY)).toBe(100);
    expect(clampSchemaValidateTimeoutMs(Number.NEGATIVE_INFINITY)).toBe(100);
  });
});
