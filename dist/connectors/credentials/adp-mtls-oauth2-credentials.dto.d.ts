/**
 * Credentials for an ADP ConnectorInstance (authType=MTLS_OAUTH2).
 * Stored encrypted in ConnectorInstance.credsJson by the existing svc
 * machinery; resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'MTLS_OAUTH2', creds: { clientId, clientSecret, certificatePem, privateKeyPem, tokenUrl } }.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 3
 */
export declare class AdpMTLSOAuth2CredentialsDTO {
    clientId: string;
    clientSecret: string;
    certificatePem: string;
    privateKeyPem: string;
    tokenUrl?: string;
}
