/**
 * Credentials for a Zendesk ConnectorInstance (authType=ZENDESK_OAUTH2).
 *
 * Produced by the OAuth handshake in svc — never accepted directly from the
 * client. The DTO exists so the persistence + resolve paths can validate the
 * bytes the handshake stored.
 *
 * Spec: docs/superpowers/specs/2026-05-23-zendesk-oauth2-design.md
 */
export declare class ZendeskOAuth2CredentialsDTO {
    subdomain: string;
    accessToken: string;
    refreshToken: string;
}
