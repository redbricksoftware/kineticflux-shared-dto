import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Conversation } from './conversation.entity.js';
import { ConversationRoleENUM, PrincipalTypeENUM } from '../shared/enums/conversation.enum.js';
export declare class ConversationMessage {
    conversationMessageId: string;
    organizationId: string;
    organization: Relation<Organization>;
    conversationId: string;
    conversation: Relation<Conversation>;
    flowRunId: string | null;
    seq: number;
    role: ConversationRoleENUM;
    senderName: string | null;
    senderPrincipalId: string | null;
    senderPrincipalType: PrincipalTypeENUM | null;
    text: string;
    contentBlocks: Record<string, unknown>[] | null;
    createdAt: Date;
}
