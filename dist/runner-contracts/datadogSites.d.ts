/**
 * All sites of https://docs.datadoghq.com/getting_started/site/, which are also the only hosts we send the keys to.
 * So nobody can send them elsewhere with a `site` of their own.
 */
export declare const DATADOG_SITES: readonly [{
    readonly value: 'datadoghq.com';
    readonly label: 'US1 (datadoghq.com)';
}, {
    readonly value: 'us3.datadoghq.com';
    readonly label: 'US3 (us3.datadoghq.com)';
}, {
    readonly value: 'us5.datadoghq.com';
    readonly label: 'US5 (us5.datadoghq.com)';
}, {
    readonly value: 'datadoghq.eu';
    readonly label: 'EU1 (datadoghq.eu)';
}, {
    readonly value: 'ap1.datadoghq.com';
    readonly label: 'AP1 (ap1.datadoghq.com)';
}, {
    readonly value: 'ap2.datadoghq.com';
    readonly label: 'AP2 (ap2.datadoghq.com)';
}, {
    readonly value: 'uk1.datadoghq.com';
    readonly label: 'UK1 (uk1.datadoghq.com)';
}, {
    readonly value: 'ddog-gov.com';
    readonly label: 'US1-FED (ddog-gov.com)';
}, {
    readonly value: 'us2.ddog-gov.com';
    readonly label: 'US2-FED (us2.ddog-gov.com)';
}];
export declare const DATADOG_ALLOWED_SITES: ReadonlySet<string>;
/**
 * Refuses a `site` that is not in the list with `CONNECTOR_AUTH_FAILED`. Capital letters don't matter, as in DNS:
 * a user may type `DATADOGHQ.COM`.
 */
export declare function assertDatadogSite(site: string): void;
