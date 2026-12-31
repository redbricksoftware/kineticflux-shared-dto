import {
  REAPER_HEALTH_KEY_PREFIX,
  REAPER_HEALTH_SCAN_PATTERN,
} from '../src/runner-contracts/healthKeys.js';
import { TRIGGER_POLL_QUEUE } from '../src/runner-contracts/triggerTypes.js';
import {
  DATADOG_ALLOWED_SITES,
  DATADOG_SITES,
  assertDatadogSite,
} from '../src/runner-contracts/datadogSites.js';
import { ConnectorError } from '../src/shared/errors/connector-error.js';
import { ConnectorErrorCodeENUM } from '../src/shared/enums/connectorErrorCode.enum.js';

describe('runner-contracts', () => {
  it('exports the health key prefix and scan pattern of the reaper', () => {
    expect(REAPER_HEALTH_KEY_PREFIX).toBe(process.env.REAPER_HEALTH_KEY_PREFIX ?? 'kf:health:reaper');
    expect(REAPER_HEALTH_SCAN_PATTERN).toBe(`${REAPER_HEALTH_KEY_PREFIX}:*`);
  });

  it('exports TRIGGER_POLL_QUEUE', () => {
    expect(TRIGGER_POLL_QUEUE).toBe('trigger-poll');
  });

  it('exports Datadog sites and validates case-insensitively', () => {
    expect(DATADOG_SITES).toHaveLength(9);
    expect(DATADOG_ALLOWED_SITES.size).toBe(9);
    for (const { value } of DATADOG_SITES) {
      expect(DATADOG_ALLOWED_SITES.has(value)).toBe(true);
      expect(() => assertDatadogSite(value)).not.toThrow();
      expect(() => assertDatadogSite(value.toUpperCase())).not.toThrow();
    }
    expect(() => assertDatadogSite('DataDogHQ.Eu')).not.toThrow();
  });

  it('rejects unknown Datadog sites with ConnectorError(CONNECTOR_AUTH_FAILED)', () => {
    let caught: unknown;
    try {
      assertDatadogSite('evil.invalid');
    } catch (err) {
      caught = err;
    }
    expect(caught).toBeInstanceOf(ConnectorError);
    expect((caught as ConnectorError).code).toBe(ConnectorErrorCodeENUM.CONNECTOR_AUTH_FAILED);
    expect((caught as ConnectorError).message).toContain('Allowed values:');
    expect((caught as ConnectorError).message).toContain('datadoghq.com');
  });
});
