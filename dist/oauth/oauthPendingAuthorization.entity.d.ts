import { Relation } from 'typeorm';
import { McpServer } from '../mcp-server/mcpServer.entity.js';
import { OAuthClient } from './oauthClient.entity.js';
/**
 * A single in-flight authorization_code + PKCE flow (spec C §6) — the
 * consent-ticket row created when the AS shows the user a consent screen,
 * consumed exactly once when the user approves or denies. `ticketSha256` is
 * the hash of the opaque ticket handed to the consent-page redirect; the raw
 * ticket is never persisted.
 */
export declare class OAuthPendingAuthorization {
    pendingAuthorizationId: string;
    ticketSha256: string;
    clientId: string;
    client: Relation<OAuthClient>;
    codeChallenge: string;
    redirectUri: string;
    scopes: string[];
    resource: string;
    state: string | null;
    organizationId: string;
    mcpServerId: string;
    mcpServer: Relation<McpServer>;
    expiresAt: Date;
    consumedAt: Date | null;
    createdAt: Date;
}
