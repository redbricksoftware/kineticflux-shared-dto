import type { CredentialFieldType, CredentialSchemaDTO } from './credential-schema.dto.js';

/**
 * Field types whose values are SECRETS and MUST be routed to encrypted vault
 * storage — never to cleartext metadata. This is THE single source of truth
 * for what counts as a "secret" — `classifyFieldType`/`isSecretFieldType`
 * below both derive from this const rather than re-deciding independently.
 *
 * DTO-ARCH-008/QUAL-003: web's CredentialModal.tsx (FlowsCanvasPage/
 * connectorInstance) hand-declares its own copy of this set instead of
 * importing it from this (browser-safe — no runtime deps beyond a type-only
 * DTO import) module via `@kineticflux/shared-dto/connectors/credential-classification.util`.
 * That is a real second copy that can drift from this one; fixing it is a
 * web/ change, out of this package's scope, but this comment used to
 * describe that drift as intentional ("mirrors the web modal's set") — it
 * is not, it is exactly the class of bug this exhaustive-switch guard exists
 * to prevent.
 *
 * SECURITY: a field type that should be a secret but is missing here would
 * silently leak its plaintext value into metadata. The exhaustive switch in
 * `classifyFieldType` (below) forces a compile error if `CredentialFieldType`
 * grows a new variant that isn't explicitly acknowledged, so a new field type
 * cannot be added without a deliberate decision about where it lands.
 */
export const SECRET_FIELD_TYPES = ['password', 'file', 'pem'] as const satisfies readonly CredentialFieldType[];

const SECRET_FIELD_TYPE_SET: ReadonlySet<CredentialFieldType> = new Set(SECRET_FIELD_TYPES);

/** Membership check against the single source of truth (SECRET_FIELD_TYPES). */
export function isSecretFieldType(type: CredentialFieldType): boolean {
  return SECRET_FIELD_TYPE_SET.has(type);
}

/** Compile-time exhaustiveness guard. */
function assertNever(x: never): never {
  throw new Error(`splitCredsByClassification: unhandled credential field type "${String(x)}"`);
}

/**
 * Returns 'vault' for secret field types, 'metadata' otherwise. The
 * classification decision itself is made by `isSecretFieldType` (i.e.
 * `SECRET_FIELD_TYPES` above) — this switch's only job is exhaustiveness: it
 * fails to compile if `CredentialFieldType` grows a variant not listed in
 * either arm (`assertNever`). Previously this switch independently
 * re-declared which types were secret, so the const and the switch could
 * silently disagree; now there is exactly one classification decision.
 */
export function classifyFieldType(type: CredentialFieldType): 'vault' | 'metadata' {
  switch (type) {
    case 'password':
    case 'file':
    case 'pem':
    case 'text':
    case 'url':
    case 'select':
    case 'number':
      return isSecretFieldType(type) ? 'vault' : 'metadata';
    default:
      return assertNever(type);
  }
}

/**
 * Partition a credsJson record into the subset that belongs in encrypted vault storage
 * (passwords + files + PEM certificate/key material) vs cleartext metadata
 * (text/url/select/number). Classification is driven entirely by the schema's field
 * types via `classifyFieldType`/`SECRET_FIELD_TYPES` — the single source of truth.
 */
export function splitCredsByClassification(
  schema: CredentialSchemaDTO,
  credsJson: Record<string, unknown>,
): { metadata: Record<string, unknown>; vault: Record<string, unknown> } {
  const metadata: Record<string, unknown> = {};
  const vault: Record<string, unknown> = {};
  const byKey = new Map(schema.fields.map((f) => [f.key, f]));

  for (const [key, value] of Object.entries(credsJson)) {
    const field = byKey.get(key);
    if (!field) {
      throw new Error(`splitCredsByClassification: unknown field "${key}" not in schema for vendor "${schema.vendor}"`);
    }
    if (classifyFieldType(field.type) === 'vault') {
      vault[key] = value;
    } else {
      metadata[key] = value;
    }
  }
  return { metadata, vault };
}
