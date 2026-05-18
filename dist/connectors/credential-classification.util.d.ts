import type { CredentialSchemaDTO } from './credential-schema.dto';
/**
 * Partition a credsJson record into the subset that belongs in encrypted vault storage
 * (passwords + file contents) vs cleartext metadata (everything else). Classification is
 * driven entirely by the schema's field types — this is the single source of truth for
 * what counts as a "secret".
 */
export declare function splitCredsByClassification(schema: CredentialSchemaDTO, credsJson: Record<string, unknown>): {
    metadata: Record<string, unknown>;
    vault: Record<string, unknown>;
};
