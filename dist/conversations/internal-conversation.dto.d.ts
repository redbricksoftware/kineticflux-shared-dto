import { ChannelKindENUM, ConversationRoleENUM, PrincipalTypeENUM } from '../shared/enums/conversation.enum.js';
export declare class NewConversationMessageDTO {
    role: ConversationRoleENUM;
    text: string;
    senderName?: string;
    senderPrincipalId?: string;
    senderPrincipalType?: PrincipalTypeENUM;
    contentBlocks?: Record<string, unknown>[];
}
/**
 * The most messages one window answer holds. svc caps a larger `n` instead of
 * refusing it: a runner of an older version asks for 201 (window of 200, plus one).
 */
export declare const CONVERSATION_WINDOW_MAX = 200;
export declare class ConversationWindowRequestDTO {
    sessionId: string;
    flowId: string;
    flowRunId: string;
    n: number;
    order: 'ASC' | 'DESC';
    /**
     * Read forward: the OLDEST n messages with seq > afterSeq, ascending (whatever
     * `order` says), including those that the summary already covers. `hasMore`
     * then means that later messages exist. Without it: the latest n messages.
     */
    afterSeq?: number;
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
    /** Without `afterSeq`: older messages exist. With it: later messages exist. */
    hasMore: boolean;
    /** The `afterSeq` of the request, when svc honoured it. An older svc leaves it out. */
    afterSeq?: number;
}
export interface ConversationAppendResponseDTO {
    conversationId: string;
    appendedSeqs: number[];
}
