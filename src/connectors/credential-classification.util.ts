import type { CredentialFieldType, CredentialSchemaDTO } from './credential-schema.dto.js';

/**
 * THE single source of truth for whether a credential field type is a SECRET
 * (routed to encrypted vault storage) or not (routed to cleartext metadata).
 *
 * DTO-SEC-002: this used to be a `SECRET_FIELD_TYPES` array consulted by a
 * SEPARATE exhaustive switch in `classifyFieldType` — the switch guaranteed
 * every `CredentialFieldType` variant was *acknowledged*, but not that its
 * vault/metadata decision was made in the same place as that acknowledgment.
 * A "lazy fix" that added a new `case 'newtype':` to satisfy the compiler
 * without also touching the array would silently classify the new type as
 * cleartext metadata. A `Record` keyed by every `CredentialFieldType` member
 * closes that gap: TypeScript already requires this object literal to be
 * exhaustive over `CredentialFieldType` (`satisfies Record<...>` below fails
 * to compile if a variant is missing), and the vault/metadata decision for a
 * new variant is made in the SAME edit that satisfies the compiler — there is
 * no second list left to forget.
 *
 * DTO-ARCH-008/QUAL-003: web's CredentialModal.tsx (FlowsCanvasPage/
 * connectorInstance) hand-declares its own copy of this decision instead of
 * importing `SECRET_FIELD_TYPES`/`isSecretFieldType` from this (browser-safe
 * — no runtime deps beyond a type-only DTO import) module via
 * `@kineticflux/shared-dto/connectors/credential-classification.util`. That is
 * a real second copy that can drift from this one; fixing it is a web/
 * change, out of this package's scope.
 *
 * SECURITY: a field type that should be a secret but is classified
 * 'metadata' here would silently leak its plaintext value. Adding a new
 * `CredentialFieldType` variant MUST update this record — the compiler
 * enforces that you cannot forget (see the `satisfies` clause).
 */
const FIELD_TYPE_CLASSIFICATION = {
  password: 'vault',
  file: 'vault',
  pem: 'vault',
  text: 'metadata',
  url: 'metadata',
  select: 'metadata',
  number: 'metadata',
} as const satisfies Record<CredentialFieldType, 'vault' | 'metadata'>;

/**
 * Field types whose values are SECRETS and MUST be routed to encrypted vault
 * storage — never to cleartext metadata. Derived from `FIELD_TYPE_CLASSIFICATION`
 * (the single source of truth) rather than maintained independently, so it
 * can never disagree with `classifyFieldType`/`isSecretFieldType` below.
 */
export const SECRET_FIELD_TYPES: readonly CredentialFieldType[] = (
  Object.keys(FIELD_TYPE_CLASSIFICATION) as CredentialFieldType[]
).filter((type) => FIELD_TYPE_CLASSIFICATION[type] === 'vault');

/**
 * Returns 'vault' for secret field types, 'metadata' otherwise. Reads
 * directly from `FIELD_TYPE_CLASSIFICATION` — the single source of truth.
 * The runtime throw below is a defense-in-depth fallback for a value that
 * reached this function unnarrowed (e.g. parsed from persisted JSON rather
 * than passed through a typed call site): compile-time exhaustiveness is
 * already enforced by `FIELD_TYPE_CLASSIFICATION`'s `satisfies` clause above,
 * so this can only trip on a genuinely out-of-band value.
 */
export function classifyFieldType(type: CredentialFieldType): 'vault' | 'metadata' {
  const result: 'vault' | 'metadata' | undefined = FIELD_TYPE_CLASSIFICATION[type];
  if (result === undefined) {
    throw new Error(`splitCredsByClassification: unhandled credential field type "${String(type)}"`);
  }
  return result;
}

/** Membership check against the single source of truth (FIELD_TYPE_CLASSIFICATION). */
export function isSecretFieldType(type: CredentialFieldType): boolean {
  return classifyFieldType(type) === 'vault';
}

/**
 * Partition a credsJson record into the subset that belongs in encrypted vault storage
 * (passwords + files + PEM certificate/key material) vs cleartext metadata
 * (text/url/select/number). Classification is driven entirely by the schema's field
 * types via `classifyFieldType` (backed by `FIELD_TYPE_CLASSIFICATION` — the single
 * source of truth).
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
