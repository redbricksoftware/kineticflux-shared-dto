import { Relation } from 'typeorm';
import { User } from '../auth/user.entity.js';
import { McpServer } from '../mcp-server/mcpServer.entity.js';
import { OAuthClient } from './oauthClient.entity.js';
/**
 * A refresh token (spec C §7) — rotated on every use (CAS: the old row is
 * marked consumed and a new row is minted pointing back via
 * `rotatedFromSha256`), enabling refresh-token-reuse detection. `tokenSha256`
 * is the hash of the token handed to the client; the raw token is never
 * persisted.
 */
export declare class OAuthRefreshToken {
    refreshTokenId: string;
    tokenSha256: string;
    clientId: string;
    client: Relation<OAuthClient>;
    userId: string;
    user: Relation<User>;
    organizationId: string;
    mcpServerId: string;
    mcpServer: Relation<McpServer>;
    scopes: string[];
    resource: string;
    expiresAt: Date;
    rotatedFromSha256: string | null;
    createdAt: Date;
}
