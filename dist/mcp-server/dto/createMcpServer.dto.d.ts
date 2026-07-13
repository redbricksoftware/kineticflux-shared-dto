import { McpServerModeENUM } from '../../shared/enums/mcpServer.enum.js';
export declare class CreateMcpServerDTO {
    name: string;
    slug?: string;
    description?: string;
    mode?: McpServerModeENUM;
    syncTimeoutMs?: number;
}
