import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { SecretRef } from './secretRef.entity.js';
export declare enum SecretAccessActorTypeENUM {
    USER = "USER",
    WORKER = "WORKER",
    SYSTEM = "SYSTEM"
}
export declare enum SecretAccessActionENUM {
    READ = "READ",
    WRITE = "WRITE",
    DELETE = "DELETE",
    AUTH_FAILED = "AUTH_FAILED",
    KEK_INIT = "KEK_INIT",
    KEK_ROTATE = "KEK_ROTATE",
    KEK_VERIFY = "KEK_VERIFY",
    KEK_LOCK = "KEK_LOCK",
    KEK_RECOVER = "KEK_RECOVER",
    DEK_WRAP = "DEK_WRAP",
    DEK_UNWRAP = "DEK_UNWRAP",
    MIGRATION_WRAP = "MIGRATION_WRAP",
    MIGRATION_ROLLBACK = "MIGRATION_ROLLBACK",
    PHASE1_FALLBACK = "PHASE1_FALLBACK"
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
