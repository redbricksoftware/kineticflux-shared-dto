import { StandardFields } from '../shared/models/standardField.entity.js';
/**
 * Platform-scoped OAuth app registration for one connector vendor — one row
 * per vendor per deployment, NO organizationId. Secrets (clientId,
 * clientSecret, signingSecret) live in Vault at `credentialsVaultPath`; this
 * row carries only non-secret deployment config. Spec:
 * meta/docs/superpowers/specs/2026-08-21-connector-oauth-app-credential-store-design.md
 */
export declare class ConnectorOauthApp {
    connectorOauthAppId: string;
    vendor: string;
    credentialsVaultPath: string | null;
    redirectUri: string | null;
    config: Record<string, unknown> | null;
    enabled: boolean;
    updatedByUserId: string | null;
    standardFields: StandardFields;
}
