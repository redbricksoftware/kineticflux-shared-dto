import { SubmitAssistFormDTO } from './submit-assist-form.dto.js';
/**
 * Body of `POST /organizations/:orgId/flows/:flowId/assist/messages`.
 *
 * INVARIANT: exactly one of `text` or `formSubmission` must be provided.
 * Enforced server-side in `AssistController.messages` because class-validator
 * cannot express the exactly-one-of constraint cleanly. Both-empty and
 * both-set requests return 400.
 */
export declare class StartAssistMessageDTO {
    text?: string;
    formSubmission?: SubmitAssistFormDTO;
    conversationId?: string;
}
