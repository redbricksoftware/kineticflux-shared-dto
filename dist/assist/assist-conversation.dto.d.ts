import { AssistMessageDTO } from './assist-message.dto.js';
export declare class AssistConversationDTO {
    id: string;
    organizationId: string;
    flowId: string;
    createdByUserId: string;
    greeted: boolean;
    archived: boolean;
    createdAt: string;
    updatedAt: string;
    messages: AssistMessageDTO[];
}
