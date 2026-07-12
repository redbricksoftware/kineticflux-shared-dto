import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { McpServer } from '../mcp-server/mcpServer.entity.js';
import { OAuthClientKindENUM } from '../shared/enums/oauthClient.enum.js';
/**
 * OAuth 2.1 client registration (spec C §5). `clientId` is a human-legible
 * `client_<32hex>` string, not a uuid, so it can be embedded directly in
 * OAuth wire responses without a lookup hop. DYNAMIC rows are self-registered
 * via RFC 7591 (public client, no secret); CONFIDENTIAL rows are
 * admin-provisioned and hold a hashed secret for the client_credentials
 * grant.
 */
export declare class OAuthClient {
    clientId: string;
    clientSecretHash: string | null;
    clientSecretExpiresAt: Date | null;
    clientName: string;
    redirectUris: string[];
    grantTypes: string[];
    tokenEndpointAuthMethod: string;
    scope: string;
    kind: OAuthClientKindENUM;
    organizationId?: string | null;
    organization?: Relation<Organization>;
    mcpServerId?: string | null;
    mcpServer?: Relation<McpServer>;
    createdBy: string | null;
    lastUsedAt: Date | null;
    disabledAt: Date | null;
    createdAt: Date;
}
