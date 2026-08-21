/** Read-side DTO for one connector OAuth app row. Never carries clientSecret/signingSecret. */
export declare class ConnectorOauthAppViewDTO {
    vendor: string;
    clientId: string | null;
    redirectUri: string | null;
    config: Record<string, unknown> | null;
    enabled: boolean;
    hasClientSecret: boolean;
    hasSigningSecret: boolean;
    updatedAt: Date | null;
    updatedByUserId: string | null;
}
/** Write-side DTO for creating/updating a connector OAuth app. All fields optional (PATCH semantics). */
export declare class UpsertConnectorOauthAppDTO {
    clientId?: string;
    clientSecret?: string;
    signingSecret?: string;
    redirectUri?: string;
    config?: Record<string, unknown>;
    enabled?: boolean;
}
