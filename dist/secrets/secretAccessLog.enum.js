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
    /** An on-prem agent, which got the value itself. */
    SecretAccessActorTypeENUM["AGENT"] = "AGENT";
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
    // RES-X-4: a machine (never a human) auto-unsealed K_derived from the
    // Transit-sealed blob on a cold-pod cache miss. actorType is always SYSTEM
    // for this action — kept distinguishable from KEK_VERIFY (human unlock) so
    // "who unsealed this vault, and when" stays answerable (spec §5.3 step 7).
    SecretAccessActionENUM["KEK_AUTO_UNSEAL"] = "KEK_AUTO_UNSEAL";
})(SecretAccessActionENUM || (SecretAccessActionENUM = {}));
export var SecretAccessSourceENUM;
(function (SecretAccessSourceENUM) {
    SecretAccessSourceENUM["SVC"] = "SVC";
    SecretAccessSourceENUM["RUNNER"] = "RUNNER";
})(SecretAccessSourceENUM || (SecretAccessSourceENUM = {}));
