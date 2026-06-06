import { AssistConfirmationSubmission, AssistFormSubmissionValues } from './assist-message-block.dto.js';
export declare class SubmitAssistFormDTO {
    callId: string;
    values: AssistFormSubmissionValues | AssistConfirmationSubmission;
}
