import { Relation } from 'typeorm';
import { Flow } from '../runs/flow.entity.js';
import { McpServer } from './mcpServer.entity.js';
import { McpServerFlowKindENUM } from '../shared/enums/mcpServerFlow.enum.js';
export declare class McpServerFlow {
    mcpServerFlowId: string;
    mcpServerId: string;
    mcpServer: Relation<McpServer>;
    flowId: string;
    flow: Relation<Flow>;
    kind: McpServerFlowKindENUM;
    toolName: string | null;
    toolDescription: string | null;
    enabled: boolean;
    createdAt: Date;
    updatedAt: Date;
}
