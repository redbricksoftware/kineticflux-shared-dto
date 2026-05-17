/**
 * Credentials for a Slack ConnectorInstance (authType=OAUTH2).
 *
 * Produced by the OAuth handshake in svc — never accepted directly from the
 * client. The DTO exists so the persistence + reveal paths (which mirror the
 * BOT_TOKEN shape) can validate the bytes the handshake stored.
 *
 * Spec: docs/superpowers/specs/2026-05-17-slack-oauth-design.md §3 (shared-dto)
 */
export declare class SlackOAuth2CredentialsDTO {
    accessToken: string;
    workspaceId: string;
    workspaceName: string;
    botUserId?: string;
    scopes?: string;
}
