import { McpServerModeENUM } from '../../shared/enums/mcpServer.enum.js';
export declare class UpdateMcpServerDTO {
    name?: string;
    description?: string | null;
    mode?: McpServerModeENUM;
    syncTimeoutMs?: number;
    isEnabled?: boolean;
    slug?: string;
    confirmBreakingSlugChange?: boolean;
}
