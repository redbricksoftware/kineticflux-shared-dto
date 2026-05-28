"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SECRET_FIELD_TYPES = void 0;
exports.classifyFieldType = classifyFieldType;
exports.splitCredsByClassification = splitCredsByClassification;
exports.isSecretFieldType = isSecretFieldType;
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
exports.SECRET_FIELD_TYPES = ['password', 'file', 'pem'];
const SECRET_FIELD_TYPE_SET = new Set(exports.SECRET_FIELD_TYPES);
/** Compile-time exhaustiveness guard. */
function assertNever(x) {
    throw new Error(`splitCredsByClassification: unhandled credential field type "${String(x)}"`);
}
/**
 * Returns 'vault' for secret field types, 'metadata' otherwise. Implemented as
 * an exhaustive switch so adding a new `CredentialFieldType` variant WITHOUT
 * deciding its classification fails to compile (`assertNever`).
 */
function classifyFieldType(type) {
    switch (type) {
        case 'password':
        case 'file':
        case 'pem':
            return 'vault';
        case 'text':
        case 'url':
        case 'select':
        case 'number':
            return 'metadata';
        default:
            return assertNever(type);
    }
}
/**
 * Partition a credsJson record into the subset that belongs in encrypted vault storage
 * (passwords + files + PEM certificate/key material) vs cleartext metadata
 * (text/url/select/number). Classification is driven entirely by the schema's field
 * types — this is the single source of truth for what counts as a "secret", and it
 * mirrors the web modal's SECRET_FIELD_TYPES set.
 */
function splitCredsByClassification(schema, credsJson) {
    const metadata = {};
    const vault = {};
    const byKey = new Map(schema.fields.map((f) => [f.key, f]));
    for (const [key, value] of Object.entries(credsJson)) {
        const field = byKey.get(key);
        if (!field) {
            throw new Error(`splitCredsByClassification: unknown field "${key}" not in schema for vendor "${schema.vendor}"`);
        }
        if (classifyFieldType(field.type) === 'vault') {
            vault[key] = value;
        }
        else {
            metadata[key] = value;
        }
    }
    return { metadata, vault };
}
// Keep the SECRET_FIELD_TYPE_SET reference live for the membership-based variant
// used by tests / external callers that prefer a set lookup over the switch.
function isSecretFieldType(type) {
    return SECRET_FIELD_TYPE_SET.has(type);
}
