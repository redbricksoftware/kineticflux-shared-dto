/**
 * Credentials for a Salesforce ConnectorInstance
 * (authType=SALESFORCE_CLIENT_CREDENTIALS). OAuth 2.0 Client Credentials
 * Flow against an External Client App with a "run-as" integration user.
 * myDomainUrl and consumerKey are non-sensitive (instance.metadata);
 * consumerSecret is sensitive and lives in Vault.
 *
 * The token endpoint is derived as `<myDomainUrl>/services/oauth2/token` —
 * the CC grant REQUIRES the org's My Domain host (login.salesforce.com is
 * rejected by Salesforce for this flow).
 *
 * Spec: docs/superpowers/specs/2026-07-11-salesforce-oauth-client-credentials-design.md
 */
export declare class SalesforceClientCredentialsDTO {
    myDomainUrl: string;
    consumerKey: string;
    consumerSecret: string;
}
