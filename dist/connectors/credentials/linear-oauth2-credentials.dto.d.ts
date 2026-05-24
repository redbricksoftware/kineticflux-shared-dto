/**
 * Credentials for a Linear ConnectorInstance (authType=LINEAR_OAUTH2).
 *
 * Produced by the OAuth2 handshake in svc — never accepted directly from the
 * client. Access tokens expire (~10 min default); refresh tokens are long-lived.
 * Both are stored in Vault.
 */
export declare class LinearOAuth2CredentialsDTO {
    accessToken: string;
    refreshToken: string;
}
