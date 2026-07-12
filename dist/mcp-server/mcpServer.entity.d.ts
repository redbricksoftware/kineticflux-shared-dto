import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { McpServerModeENUM } from '../shared/enums/mcpServer.enum.js';
/**
 * A virtual MCP server exposed by an organization — a curated, sluggable
 * subset (or complement) of the org's flows, reachable by an external MCP
 * client over the OAuth 2.1-protected MCP transport (spec D §4). This is the
 * resource-side row; the OAuth 2.1 authorization-server entities (Task 2)
 * reference it by `mcpServerId`/`slug` for audience binding.
 */
export declare class McpServer {
    mcpServerId: string;
    organizationId: string;
    organization: Relation<Organization>;
    name: string;
    slug: string;
    description: string | null;
    mode: McpServerModeENUM;
    syncTimeoutMs: number;
    isEnabled: boolean;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
}
