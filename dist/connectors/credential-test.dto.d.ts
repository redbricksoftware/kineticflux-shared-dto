import { CredentialTestStatusENUM } from '../shared/enums';
export declare class CredentialTestRequestDTO {
    fields: Record<string, unknown>;
}
export declare class CredentialTestResponseDTO {
    status: CredentialTestStatusENUM;
    durationMs: number;
    reason?: string;
}
