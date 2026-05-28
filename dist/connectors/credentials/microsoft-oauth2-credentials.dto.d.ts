/**
 * Credentials for a Microsoft OAuth2 ConnectorInstance
 * (authType=MICROSOFT_OAUTH2).
 *
 * Covers Microsoft 365, Azure AD, Teams, Outlook, SharePoint, and OneDrive
 * connectors. tenantId scopes the token endpoint; clientId + clientSecret
 * identify the registered Azure AD application; accessToken + refreshToken are
 * the user-delegated or app tokens. grantedScopes is stored as a
 * space-separated string (matching Microsoft's token response format) for
 * runtime scope-check decisions.
 *
 * Resolved envelope:
 * `{ authType: 'MICROSOFT_OAUTH2', creds: { tenantId, clientId, clientSecret,
 *   accessToken, refreshToken, grantedScopes? } }`.
 */
export declare class MicrosoftOAuth2CredentialsDTO {
    tenantId: string;
    clientId: string;
    clientSecret: string;
    accessToken: string;
    refreshToken: string;
    grantedScopes?: string;
    /**
     * Per-org Dataverse environment URL for Dynamics 365 (vendor='dynamics365').
     * Not used by m365 or power-bi — those resolve against fixed audiences
     * (graph.microsoft.com and analysis.windows.net/powerbi/api respectively).
     * Dynamics tokens are per-environment so the URL controls both the OAuth
     * scope at refresh time and the Web API base URL at request time.
     */
    dataverseUrl?: string;
}
