import { SecretKindENUM } from '../shared/enums/secretKind.enum.js';
export declare class CreateSecretRefDTO {
    name: string;
    kind: SecretKindENUM;
    value: string;
    allowedOnAgents?: boolean;
}
export declare class UpdateSecretRefDTO {
    name?: string;
}
