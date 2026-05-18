"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.splitCredsByClassification = splitCredsByClassification;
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
        if (field.type === 'password' || field.type === 'file' || field.type === 'pem') {
            vault[key] = value;
        }
        else {
            metadata[key] = value;
        }
    }
    return { metadata, vault };
}
