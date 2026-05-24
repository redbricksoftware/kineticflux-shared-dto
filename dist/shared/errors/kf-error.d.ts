export interface KFErrorJSON {
    name: string;
    code: string;
    message: string;
    retryable: boolean;
    userMessage?: string;
}
export interface IKFError {
    readonly code: string;
    readonly message: string;
    readonly retryable: boolean;
    readonly userMessage?: string;
    toJSON(): KFErrorJSON;
}
export declare abstract class KFError extends Error implements IKFError {
    abstract readonly code: string;
    readonly retryable: boolean;
    readonly userMessage?: string;
    constructor(message: string, opts?: {
        retryable?: boolean;
        userMessage?: string;
    });
    toJSON(): KFErrorJSON;
}
export declare function isKFError(e: unknown): e is IKFError;
