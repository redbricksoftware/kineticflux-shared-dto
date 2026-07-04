import { AssistConversationKindENUM } from '../shared/enums/assistConversationKind.enum.js';
import { AssistMessageDTO } from './assist-message.dto.js';
export declare class AssistConversationDTO {
    id: string;
    organizationId: string;
    kind: AssistConversationKindENUM;
    title: string | null;
    flowId: string | null;
    ownerUserId: string | null;
    createdByUserId: string;
    greeted: boolean;
    archived: boolean;
    createdAt: string;
    updatedAt: string;
    messages: AssistMessageDTO[];
}
