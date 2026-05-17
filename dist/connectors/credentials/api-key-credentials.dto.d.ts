/**
 * Credentials for any vendor ConnectorInstance whose authType is API_KEY.
 * Generic on purpose — vendors with distinct key formats (Stripe sk_*, HubSpot
 * pat-*, Pipedrive 40-hex, etc.) validate the prefix at the connector runtime
 * (e.g. makeStripeClient). The DTO only enforces non-empty string + length cap.
 *
 * Stored encrypted in ConnectorInstance.credsJson; resolved at runtime by
 * ctx.connectorInstanceResolver into { authType: 'API_KEY', creds: { apiKey } }.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 6+
 */
export declare class ApiKeyCredentialsDTO {
    apiKey: string;
}
