/**
 * Audit enums for the secret-access log (`secret_access_logs`).
 *
 * Extracted from `secretAccessLog.entity.ts` (M18) so the enum values can be
 * imported without pulling the TypeORM entity module. They stay in the
 * `secrets/` domain — these are audit-domain identifiers, not cross-cutting,
 * so they belong here rather than in `shared/enums/`.
 */

export enum SecretAccessActorTypeENUM {
  USER = 'USER',
  WORKER = 'WORKER',
  SYSTEM = 'SYSTEM',
  /** An on-prem agent, which got the value itself. */
  AGENT = 'AGENT',
}

export enum SecretAccessActionENUM {
  READ = 'READ',
  WRITE = 'WRITE',
  DELETE = 'DELETE',
  AUTH_FAILED = 'AUTH_FAILED',
  // Phase 2 additions:
  KEK_INIT = 'KEK_INIT',
  KEK_ROTATE = 'KEK_ROTATE',
  KEK_VERIFY = 'KEK_VERIFY',
  KEK_LOCK = 'KEK_LOCK',
  KEK_RECOVER = 'KEK_RECOVER',
  DEK_WRAP = 'DEK_WRAP',
  DEK_UNWRAP = 'DEK_UNWRAP',
  MIGRATION_WRAP = 'MIGRATION_WRAP',
  MIGRATION_ROLLBACK = 'MIGRATION_ROLLBACK',
  MIGRATION_DESTROY = 'MIGRATION_DESTROY',
  PHASE1_FALLBACK = 'PHASE1_FALLBACK',
  // RES-X-4: a machine (never a human) auto-unsealed K_derived from the
  // Transit-sealed blob on a cold-pod cache miss. actorType is always SYSTEM
  // for this action — kept distinguishable from KEK_VERIFY (human unlock) so
  // "who unsealed this vault, and when" stays answerable (spec §5.3 step 7).
  KEK_AUTO_UNSEAL = 'KEK_AUTO_UNSEAL',
}

export enum SecretAccessSourceENUM {
  SVC = 'SVC',
  RUNNER = 'RUNNER',
}
