/**
 * Credentials for a PayPal ConnectorInstance with authType=PAYPAL_OAUTH2.
 * Pure server-to-server client_credentials grant — no browser flow.
 *
 * The user supplies these three fields via the connector modal. svc validates
 * by minting a test token at save time. The accessToken is NOT stored here
 * because it is minted JIT during credential resolution — Vault only stores
 * clientSecret; instance.metadata stores environment and clientId.
 *
 * Resolved at runtime into { authType: 'PAYPAL_OAUTH2', creds: {
 *   environment, clientId, clientSecret, accessToken } }.
 */
/**
 * PayPal API environment. Values are lowercase by vendor contract — they select
 * the API base host (sandbox vs live); the runner's token mint depends on the
 * exact literal, so do NOT uppercase these.
 */
export declare enum PaypalEnvironmentENUM {
    SANDBOX = "sandbox",
    LIVE = "live"
}
export declare class PaypalOAuth2CredentialsDTO {
    environment: PaypalEnvironmentENUM;
    clientId: string;
    clientSecret: string;
}
