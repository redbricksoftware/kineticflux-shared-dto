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
    /**
     * When this refresh token was consumed (single-use rotation). NULL while the
     * token is live; set to now() by the rotation CAS. Consumed rows are RETAINED
     * as tombstones (not deleted) until their natural `expiresAt`, so a replay of
     * a token that was already rotated any number of generations ago is still
     * detectable as reuse — closing the multi-generation evasion in SVC-SEC-112.
     * The `consumedAt IS NULL` predicate is the single-use guard on rotation and
     * the liveness filter on `peekRefreshRow`.
     */
    consumedAt: Date | null;
    createdAt: Date;
}
