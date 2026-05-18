export type CredentialFieldType = 'text' | 'password' | 'url' | 'pem' | 'file';
export declare class CredentialFieldDTO {
    key: string;
    displayName: string;
    info?: string;
    type: CredentialFieldType;
    required: boolean;
    accept?: string[];
}
export declare class CredentialSchemaDTO {
    vendor: string;
    testable: boolean;
    fields: CredentialFieldDTO[];
}
