import type { CredentialFieldType, CredentialSchemaDTO } from './credential-schema.dto.js';
/**
 * Field types whose values are SECRETS and MUST be routed to encrypted vault
 * storage — never to cleartext metadata. Derived from `FIELD_TYPE_CLASSIFICATION`
 * (the single source of truth) rather than maintained independently, so it
 * can never disagree with `classifyFieldType`/`isSecretFieldType` below.
 */
export declare const SECRET_FIELD_TYPES: readonly CredentialFieldType[];
/**
 * Returns 'vault' for secret field types, 'metadata' otherwise. Reads
 * directly from `FIELD_TYPE_CLASSIFICATION` — the single source of truth.
 * The runtime throw below is a defense-in-depth fallback for a value that
 * reached this function unnarrowed (e.g. parsed from persisted JSON rather
 * than passed through a typed call site): compile-time exhaustiveness is
 * already enforced by `FIELD_TYPE_CLASSIFICATION`'s `satisfies` clause above,
 * so this can only trip on a genuinely out-of-band value.
 */
export declare function classifyFieldType(type: CredentialFieldType): 'vault' | 'metadata';
/** Membership check against the single source of truth (FIELD_TYPE_CLASSIFICATION). */
export declare function isSecretFieldType(type: CredentialFieldType): boolean;
/**
 * Partition a credsJson record into the subset that belongs in encrypted vault storage
 * (passwords + files + PEM certificate/key material) vs cleartext metadata
 * (text/url/select/number). Classification is driven entirely by the schema's field
 * types via `classifyFieldType` (backed by `FIELD_TYPE_CLASSIFICATION` — the single
 * source of truth).
 */
export declare function splitCredsByClassification(schema: CredentialSchemaDTO, credsJson: Record<string, unknown>): {
    metadata: Record<string, unknown>;
    vault: Record<string, unknown>;
};
