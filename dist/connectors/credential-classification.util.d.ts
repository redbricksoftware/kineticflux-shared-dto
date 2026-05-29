import type { CredentialFieldType, CredentialSchemaDTO } from './credential-schema.dto.js';
/**
 * Field types whose values are SECRETS and MUST be routed to encrypted vault
 * storage — never to cleartext metadata. This is the single source of truth for
 * what counts as a "secret"; it mirrors the web modal's SECRET_FIELD_TYPES set.
 *
 * SECURITY: a field type that should be a secret but is missing here would
 * silently leak its plaintext value into metadata. The exhaustive switch in
 * `classifyFieldType` (below) forces a compile error if `CredentialFieldType`
 * grows a new variant that isn't explicitly classified, so a new secret type
 * cannot be added without a deliberate decision about where it lands.
 */
export declare const SECRET_FIELD_TYPES: readonly ["password", "file", "pem"];
/**
 * Returns 'vault' for secret field types, 'metadata' otherwise. Implemented as
 * an exhaustive switch so adding a new `CredentialFieldType` variant WITHOUT
 * deciding its classification fails to compile (`assertNever`).
 */
export declare function classifyFieldType(type: CredentialFieldType): 'vault' | 'metadata';
/**
 * Partition a credsJson record into the subset that belongs in encrypted vault storage
 * (passwords + files + PEM certificate/key material) vs cleartext metadata
 * (text/url/select/number). Classification is driven entirely by the schema's field
 * types — this is the single source of truth for what counts as a "secret", and it
 * mirrors the web modal's SECRET_FIELD_TYPES set.
 */
export declare function splitCredsByClassification(schema: CredentialSchemaDTO, credsJson: Record<string, unknown>): {
    metadata: Record<string, unknown>;
    vault: Record<string, unknown>;
};
export declare function isSecretFieldType(type: CredentialFieldType): boolean;
