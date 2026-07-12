import { Relation } from 'typeorm';
import { User } from '../auth/user.entity.js';
import { McpServer } from '../mcp-server/mcpServer.entity.js';
import { OAuthClient } from './oauthClient.entity.js';
/**
 * A user's standing consent for a client to act against a given MCP server
 * (spec C §6) — checked on subsequent authorization requests so the consent
 * screen is skipped once granted, until `revokedAt` is set. One row per
 * (user, client, mcpServer) triple.
 */
export declare class OAuthConsentGrant {
    consentGrantId: string;
    userId: string;
    user: Relation<User>;
    clientId: string;
    client: Relation<OAuthClient>;
    mcpServerId: string;
    mcpServer: Relation<McpServer>;
    organizationId: string;
    scopes: string[];
    grantedAt: Date;
    revokedAt: Date | null;
    createdAt: Date;
}
