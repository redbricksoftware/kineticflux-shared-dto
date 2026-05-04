import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { SecretRef } from './secretRef.entity';
export declare enum SecretAccessActorTypeENUM {
    USER = "USER",
    WORKER = "WORKER",
    SYSTEM = "SYSTEM"
}
export declare enum SecretAccessActionENUM {
    READ = "READ",
    WRITE = "WRITE",
    DELETE = "DELETE",
    AUTH_FAILED = "AUTH_FAILED"
}
export declare enum SecretAccessSourceENUM {
    SVC = "SVC",
    RUNNER = "RUNNER"
}
export declare class SecretAccessLog {
    accessLogId: string;
    organizationId: string | null;
    organization?: Relation<Organization>;
    secretRefId?: string;
    secretRef?: Relation<SecretRef>;
    actorType: SecretAccessActorTypeENUM;
    actorId: string;
    action: SecretAccessActionENUM;
    source: SecretAccessSourceENUM;
    ipAddress?: string;
    succeeded: boolean;
    errorReason?: string;
    createdAt: Date;
}
