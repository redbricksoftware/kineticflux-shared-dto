import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Flow } from '../runs/flow.entity.js';
import { ChannelKindENUM } from '../shared/enums/conversation.enum.js';
/** Goes with its flow and its organization. A flow in the bin keeps its conversations. */
export declare class Conversation {
    conversationId: string;
    organizationId: string;
    organization: Relation<Organization>;
    flowId: string;
    flow: Relation<Flow>;
    sessionId: string;
    channelKind: ChannelKindENUM;
    channelRef: Record<string, unknown>;
    summary: string | null;
    summarizedThroughSeq: number;
    lastMessageAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}
