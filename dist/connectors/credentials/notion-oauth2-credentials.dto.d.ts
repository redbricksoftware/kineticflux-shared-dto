/**
 * Credentials for a Notion ConnectorInstance (authType=NOTION_OAUTH2).
 *
 * Produced by the OAuth handshake in svc — never accepted directly from the
 * client. The DTO exists so the persistence + resolve paths can validate the
 * bytes the handshake stored.
 *
 * NOTE: Notion OAuth2 access tokens are PERMANENT until revoked — there is
 * NO refresh token. The envelope therefore carries only `accessToken`.
 */
export declare class NotionOAuth2CredentialsDTO {
    accessToken: string;
}
