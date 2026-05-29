import { AssistMessageBlock } from './assist-message-block.dto.js';
import { AssistMessageRoleENUM } from './assist-message-role.enum.js';
export declare class AssistMessageDTO {
    id: string;
    conversationId: string;
    organizationId: string;
    role: AssistMessageRoleENUM;
    blocks: AssistMessageBlock[];
    inputTokens: number | null;
    outputTokens: number | null;
    cacheCreationTokens: number | null;
    cacheReadTokens: number | null;
    costUsd: string | null;
    modelId: string | null;
    createdAt: string;
}
