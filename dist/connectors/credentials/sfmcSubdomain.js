/**
 * SFMC tenant-specific subdomain (TSSD): "mc" followed by letters, digits and
 * interior hyphens, e.g. Salesforce's documented `mc563885gzs27c5t9-63k636ttgm`.
 *
 * The value is placed in a hostname, so the pattern must never match more than
 * ONE DNS label (no dots, slashes, `@`, or edge hyphens). Shared by the DTO and
 * by every service that builds the auth URL, so the copies cannot drift.
 */
export const SFMC_SUBDOMAIN_PATTERN = /^mc[a-z0-9](?:[a-z0-9-]{0,59}[a-z0-9])?$/i;
