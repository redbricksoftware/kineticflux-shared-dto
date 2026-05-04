import { AssistFormDescriptor, AssistFormSubmissionValues } from './assist-message-block.dto';
import { AssistToolNameENUM } from './assist-tool-name.enum';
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
