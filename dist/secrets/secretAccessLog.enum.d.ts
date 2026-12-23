/**
 * Audit enums for the secret-access log (`secret_access_logs`).
 *
 * Extracted from `secretAccessLog.entity.ts` (M18) so the enum values can be
 * imported without pulling the TypeORM entity module. They stay in the
 * `secrets/` domain — these are audit-domain identifiers, not cross-cutting,
 * so they belong here rather than in `shared/enums/`.
 */
export declare enum SecretAccessActorTypeENUM {
    USER = "USER",
    WORKER = "WORKER",
    SYSTEM = "SYSTEM",
    /** An on-prem agent, which got the value itself. */
    AGENT = "AGENT"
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
    MIGRATION_DESTROY = "MIGRATION_DESTROY",
    PHASE1_FALLBACK = "PHASE1_FALLBACK",
    KEK_AUTO_UNSEAL = "KEK_AUTO_UNSEAL"
}
export declare enum SecretAccessSourceENUM {
    SVC = "SVC",
    RUNNER = "RUNNER"
}
