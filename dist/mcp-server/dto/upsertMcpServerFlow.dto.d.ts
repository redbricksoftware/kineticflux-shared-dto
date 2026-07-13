import { McpServerFlowKindENUM } from '../../shared/enums/mcpServerFlow.enum.js';
export declare class UpsertMcpServerFlowDTO {
    kind: McpServerFlowKindENUM;
    toolName?: string | null;
    toolDescription?: string | null;
    enabled?: boolean;
}
