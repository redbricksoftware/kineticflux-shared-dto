import { Relation } from 'typeorm';
import { User } from '../auth/user.entity.js';
import { McpServer } from '../mcp-server/mcpServer.entity.js';
import { OAuthClient } from './oauthClient.entity.js';
/**
 * A minted authorization code (spec C §6) — issued once the user approves an
 * `OAuthPendingAuthorization`, single-use, exchanged at the token endpoint
 * for an access + refresh token pair. `codeSha256` is the hash of the code
 * handed to the client; the raw code is never persisted.
 */
export declare class OAuthAuthorizationCode {
    authorizationCodeId: string;
    codeSha256: string;
    clientId: string;
    client: Relation<OAuthClient>;
    userId: string;
    user: Relation<User>;
    organizationId: string;
    mcpServerId: string;
    mcpServer: Relation<McpServer>;
    codeChallenge: string;
    redirectUri: string;
    scopes: string[];
    resource: string;
    expiresAt: Date;
    createdAt: Date;
}
