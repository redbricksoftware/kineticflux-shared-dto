import { Relation } from 'typeorm';
import { Trigger } from './trigger.entity.js';
export declare class TriggerPollCursor {
    id: string;
    triggerId: string;
    trigger: Relation<Trigger>;
    cursorValue: string | null;
    organizationId: string;
    createdAt: Date;
    updatedAt: Date;
}
