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
export declare class PaypalOAuth2CredentialsDTO {
    environment: 'sandbox' | 'live';
    clientId: string;
    clientSecret: string;
}
