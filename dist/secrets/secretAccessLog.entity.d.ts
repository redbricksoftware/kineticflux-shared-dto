import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { SecretRef } from './secretRef.entity.js';
import { SecretAccessActionENUM, SecretAccessActorTypeENUM, SecretAccessSourceENUM } from './secretAccessLog.enum.js';
export declare class SecretAccessLog {
    accessLogId: string;
    organizationId: string | null;
    organization?: Relation<Organization>;
    secretRefId?: string;
    secretRef?: Relation<SecretRef>;
    actorType: SecretAccessActorTypeENUM;
    actorId: string;
    flowRunId?: string | null;
    action: SecretAccessActionENUM;
    source: SecretAccessSourceENUM;
    ipAddress?: string;
    succeeded: boolean;
    errorReason?: string;
    createdAt: Date;
}
