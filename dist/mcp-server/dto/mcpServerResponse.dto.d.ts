import { McpServerFlowKindENUM } from '../../shared/enums/mcpServerFlow.enum.js';
import { McpServerModeENUM } from '../../shared/enums/mcpServer.enum.js';
import { type McpFlowIneligibilityReason } from '../mcpServerFlow.constants.js';
/** Read-side preview of a single tool exposed by an MCP server (one per attached, enabled flow). */
export declare class McpServerToolPreviewDTO {
    toolName: string;
    description: string;
    flowId: string;
    flowName: string;
    inputFields: string[];
}
/** Assignment details for a flow that is (or could be) attached to an MCP server. */
export declare class McpServerFlowAssignmentDTO {
    kind: McpServerFlowKindENUM;
    toolName: string | null;
    toolDescription: string | null;
    enabled: boolean;
}
/** A single org flow evaluated for MCP-server eligibility (used by the flow-picker UI). */
export declare class EligibleFlowDTO {
    flowId: string;
    flowName: string;
    eligible: boolean;
    reason?: McpFlowIneligibilityReason;
    reasonDetail?: string;
    assignment?: McpServerFlowAssignmentDTO;
}
/** Read-side DTO for a single `McpServer` row. */
export declare class McpServerResponseDTO {
    mcpServerId: string;
    organizationId: string;
    name: string;
    slug: string;
    canonicalUrl: string;
    description: string | null;
    mode: McpServerModeENUM;
    syncTimeoutMs: number;
    isEnabled: boolean;
    toolCount: number;
    createdAt: Date;
    updatedAt: Date;
}
/** Read-side DTO for a single `McpClient` row (never carries the client secret). */
export declare class McpClientResponseDTO {
    clientId: string;
    clientName: string;
    disabledAt: Date | null;
    lastUsedAt: Date | null;
    createdAt: Date;
}
/** One-time reveal of a newly-minted MCP client secret. Never persisted or re-servable. */
export declare class McpClientSecretRevealDTO {
    clientId: string;
    clientSecret: string;
    clientName: string;
}
