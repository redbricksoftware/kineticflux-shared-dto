import { AssistFormDescriptor, AssistFormSubmissionValues } from './assist-message-block.dto';
import { AssistToolNameENUM } from './assist-tool-name.enum';
/**
 * Union of all server-sent events emitted by the Assist SSE endpoints.
 *
 * Convention: `messageId` may be `''` (empty string) on catch-all controller
 * errors that fire before any assistant message has been allocated (e.g., a
 * dispatch_error or stream_error thrown outside the normal tool loop). Client-
 * side handlers that key by messageId must tolerate this empty-string case and
 * not assume a corresponding message row exists in the conversation.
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
} | {
    type: 'form-prompt';
    messageId: string;
    callId: string;
    form: AssistFormDescriptor;
} | {
    type: 'form-submission';
    messageId: string;
    callId: string;
    values: AssistFormSubmissionValues;
} | {
    type: 'usage';
    messageId: string;
    inputTokens: number;
    outputTokens: number;
    costUsd: string | null;
    modelId: string;
} | {
    type: 'error';
    messageId: string;
    code: string;
    message: string;
} | {
    type: 'done';
    messageId: string;
};
