import { CredentialTestStatusENUM } from '../shared/enums/index.js';
export declare class CredentialTestRequestDTO {
    fields: Record<string, string>;
}
export declare class CredentialTestResponseDTO {
    status: CredentialTestStatusENUM;
    durationMs: number;
    reason?: string;
}
