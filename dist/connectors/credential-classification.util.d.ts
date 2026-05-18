import type { CredentialSchemaDTO } from './credential-schema.dto';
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
