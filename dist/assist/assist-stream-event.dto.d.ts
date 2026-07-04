import { AssistConfirmationSubmission, AssistFormDescriptor, AssistFormSubmissionValues } from './assist-message-block.dto.js';
import { AssistToolNameENUM } from './assist-tool-name.enum.js';
import type { FlowGraph } from '../runs/flow.entity.js';
/**
 * Union of all server-sent events emitted by the Assist SSE endpoints.
 *
 * Convention: `messageId` may be `''` (empty string) on catch-all controller
 * errors that fire before any assistant message has been allocated (e.g., a
 * dispatch_error or stream_error thrown outside the normal tool loop). Client-
 * side handlers that key by messageId must tolerate this empty-string case and
 * not assume a corresponding message row exists in the conversation.
 *
 * `flow-snapshot` carries the full in-memory `workingFlowData` after a
 * successful mutation tool (add_node / add_edge / set_field_value /
 * apply_template). The canvas applies it live so the user sees changes
 * accumulate over the dispatch loop without waiting for the end-of-turn
 * persistence + refetch cycle.
 */
export type AssistStreamEvent = {
    type: 'text-delta';
    messageId: string;
    delta: string;
} | {
    type: 'tool-call';
    messageId: string;
    callId: string;
    toolName: AssistToolNameENUM;
    args: unknown;
} | {
    type: 'tool-result';
    messageId: string;
    callId: string;
    result: unknown;
    isError?: boolean;
} | {
    type: 'flow-snapshot';
    messageId: string;
    graph: FlowGraph;
} | {
    type: 'form-prompt';
    messageId: string;
    callId: string;
    form: AssistFormDescriptor;
} | {
    type: 'form-submission';
    messageId: string;
    callId: string;
    values: AssistFormSubmissionValues | AssistConfirmationSubmission;
} | {
    type: 'confirmation-required';
    messageId: string;
    callId: string;
    toolName: string;
    summary: {
        title: string;
        detail: string;
    };
} | {
    type: 'usage';
    messageId: string;
    inputTokens: number;
    outputTokens: number;
    cacheCreationTokens: number;
    cacheReadTokens: number;
    costUsd: string | null;
    modelId: string;
} | {
    type: 'error';
    messageId: string;
    code: string;
    message: string;
} | {
    type: 'warning';
    messageId: string;
    code: string;
    message: string;
} | {
    type: 'trigger-secret';
    messageId: string;
    vertexId: string;
    componentId: string;
    signingSecret: string;
} | {
    type: 'conversation-meta';
    messageId: string;
    conversationId: string;
} | {
    type: 'conversation-title';
    messageId: string;
    conversationId: string;
    title: string;
} | {
    type: 'done';
    messageId: string;
};
