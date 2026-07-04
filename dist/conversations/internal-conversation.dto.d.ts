import { ChannelKindENUM, ConversationRoleENUM, PrincipalTypeENUM } from '../shared/enums/conversation.enum.js';
export declare class NewConversationMessageDTO {
    role: ConversationRoleENUM;
    text: string;
    senderName?: string;
    senderPrincipalId?: string;
    senderPrincipalType?: PrincipalTypeENUM;
    contentBlocks?: Record<string, unknown>[];
}
export declare class ConversationWindowRequestDTO {
    sessionId: string;
    flowId: string;
    flowRunId: string;
    n: number;
    order: 'ASC' | 'DESC';
}
export declare class ConversationAppendRequestDTO {
    sessionId: string;
    flowId: string;
    flowRunId: string;
    channelKind: ChannelKindENUM;
    channelRef: Record<string, unknown>;
    messages: NewConversationMessageDTO[];
}
export declare class ConversationSummaryRequestDTO {
    conversationId: string;
    flowRunId: string;
    summary: string;
    summarizedThroughSeq: number;
}
export interface StoredMessageWireDTO {
    seq: number;
    role: ConversationRoleENUM;
    senderName: string | null;
    senderPrincipalId: string | null;
    text: string;
    contentBlocks: Record<string, unknown>[] | null;
}
export interface ConversationWindowResponseDTO {
    conversationId: string;
    summary: string | null;
    summarizedThroughSeq: number;
    messages: StoredMessageWireDTO[];
    hasMore: boolean;
}
export interface ConversationAppendResponseDTO {
    conversationId: string;
    appendedSeqs: number[];
}
