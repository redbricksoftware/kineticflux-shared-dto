import { ConnectorErrorCodeENUM } from '../shared/enums/connectorErrorCode.enum.js';
import { ConnectorError } from '../shared/errors/connector-error.js';

/**
 * All sites of https://docs.datadoghq.com/getting_started/site/, which are also the only hosts we send the keys to.
 * So nobody can send them elsewhere with a `site` of their own.
 */
export const DATADOG_SITES = [
  { value: 'datadoghq.com', label: 'US1 (datadoghq.com)' },
  { value: 'us3.datadoghq.com', label: 'US3 (us3.datadoghq.com)' },
  { value: 'us5.datadoghq.com', label: 'US5 (us5.datadoghq.com)' },
  { value: 'datadoghq.eu', label: 'EU1 (datadoghq.eu)' },
  { value: 'ap1.datadoghq.com', label: 'AP1 (ap1.datadoghq.com)' },
  { value: 'ap2.datadoghq.com', label: 'AP2 (ap2.datadoghq.com)' },
  { value: 'uk1.datadoghq.com', label: 'UK1 (uk1.datadoghq.com)' },
  { value: 'ddog-gov.com', label: 'US1-FED (ddog-gov.com)' },
  { value: 'us2.ddog-gov.com', label: 'US2-FED (us2.ddog-gov.com)' },
] as const;

export const DATADOG_ALLOWED_SITES: ReadonlySet<string> = new Set(
  DATADOG_SITES.map(({ value }) => value),
);

/**
 * Refuses a `site` that is not in the list with `CONNECTOR_AUTH_FAILED`. Capital letters don't matter, as in DNS:
 * a user may type `DATADOGHQ.COM`.
 */
export function assertDatadogSite(site: string): void {
  const normalised = site.toLowerCase();
  if (!DATADOG_ALLOWED_SITES.has(normalised)) {
    throw new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_AUTH_FAILED,
      'datadog',
      `Invalid site: ${JSON.stringify(site)} is not a recognised Datadog site. ` +
        `Allowed values: ${[...DATADOG_ALLOWED_SITES].join(', ')}.`,
    );
  }
}
