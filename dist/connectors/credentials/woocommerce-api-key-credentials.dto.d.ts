/**
 * Credentials for a WooCommerce ConnectorInstance
 * (authType=WOOCOMMERCE_API_KEY).
 *
 * Three-field shape: storeUrl (metadata) + consumerKey (Vault) + consumerSecret (Vault).
 * WooCommerce REST API v3 authenticates via HTTP Basic auth using consumerKey as
 * the username and consumerSecret as the password.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - storeUrl       → metadata (text-typed, non-secret)
 *   - consumerKey    → Vault (password-typed secret)
 *   - consumerSecret → Vault (password-typed secret)
 *
 * // TODO(S7): add SSRF guard on storeUrl at svc validate time.
 *
 * Resolved envelope:
 * `{ authType: 'WOOCOMMERCE_API_KEY', creds: { storeUrl, consumerKey, consumerSecret } }`.
 *
 * Audit ref: 2026-05-29-runner-connectors-security.md [CRITICAL]
 */
export declare class WoocommerceApiKeyCredentialsDTO {
    storeUrl: string;
    consumerKey: string;
    consumerSecret: string;
}
