/** Their hosts are in runner/src/connectors/adp/adp-regions.ts and svc/src/connectors/internal/adpRegions.ts. */
declare const ADP_REGIONS: readonly ['na', 'eu'];
/**
 * Credentials for an ADP ConnectorInstance (authType=MTLS_OAUTH2).
 * Only svc uses them (AdpProxyService); they never reach the runner.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 3
 */
export declare class AdpMTLSOAuth2CredentialsDTO {
    clientId: string;
    clientSecret: string;
    certificatePem: string;
    privateKeyPem: string;
    privateKeyPassphrase?: string;
    region?: (typeof ADP_REGIONS)[number];
}
export {};
