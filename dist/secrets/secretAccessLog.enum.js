/**
 * Audit enums for the secret-access log (`secret_access_logs`).
 *
 * Extracted from `secretAccessLog.entity.ts` (M18) so the enum values can be
 * imported without pulling the TypeORM entity module. They stay in the
 * `secrets/` domain — these are audit-domain identifiers, not cross-cutting,
 * so they belong here rather than in `shared/enums/`.
 */
export var SecretAccessActorTypeENUM;
(function (SecretAccessActorTypeENUM) {
    SecretAccessActorTypeENUM["USER"] = "USER";
    SecretAccessActorTypeENUM["WORKER"] = "WORKER";
    SecretAccessActorTypeENUM["SYSTEM"] = "SYSTEM";
})(SecretAccessActorTypeENUM || (SecretAccessActorTypeENUM = {}));
export var SecretAccessActionENUM;
(function (SecretAccessActionENUM) {
    SecretAccessActionENUM["READ"] = "READ";
    SecretAccessActionENUM["WRITE"] = "WRITE";
    SecretAccessActionENUM["DELETE"] = "DELETE";
    SecretAccessActionENUM["AUTH_FAILED"] = "AUTH_FAILED";
    // Phase 2 additions:
    SecretAccessActionENUM["KEK_INIT"] = "KEK_INIT";
    SecretAccessActionENUM["KEK_ROTATE"] = "KEK_ROTATE";
    SecretAccessActionENUM["KEK_VERIFY"] = "KEK_VERIFY";
    SecretAccessActionENUM["KEK_LOCK"] = "KEK_LOCK";
    SecretAccessActionENUM["KEK_RECOVER"] = "KEK_RECOVER";
    SecretAccessActionENUM["DEK_WRAP"] = "DEK_WRAP";
    SecretAccessActionENUM["DEK_UNWRAP"] = "DEK_UNWRAP";
    SecretAccessActionENUM["MIGRATION_WRAP"] = "MIGRATION_WRAP";
    SecretAccessActionENUM["MIGRATION_ROLLBACK"] = "MIGRATION_ROLLBACK";
    SecretAccessActionENUM["MIGRATION_DESTROY"] = "MIGRATION_DESTROY";
    SecretAccessActionENUM["PHASE1_FALLBACK"] = "PHASE1_FALLBACK";
})(SecretAccessActionENUM || (SecretAccessActionENUM = {}));
export var SecretAccessSourceENUM;
(function (SecretAccessSourceENUM) {
    SecretAccessSourceENUM["SVC"] = "SVC";
    SecretAccessSourceENUM["RUNNER"] = "RUNNER";
})(SecretAccessSourceENUM || (SecretAccessSourceENUM = {}));
