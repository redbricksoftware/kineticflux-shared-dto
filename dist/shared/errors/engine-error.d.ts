import { EngineErrorCodeENUM } from '../enums/engineErrorCode.enum.js';
import { KFError } from './kf-error.js';
export interface ValidationIssue {
    path: (string | number)[];
    message: string;
}
export declare class EngineError extends KFError {
    readonly code: EngineErrorCodeENUM;
    constructor(code: EngineErrorCodeENUM, message: string, opts?: {
        cause?: unknown;
    });
}
export declare class EngineValidationError extends EngineError {
    readonly vertexId: string;
    readonly boundary: 'input' | 'output';
    readonly issues: ValidationIssue[];
    constructor(vertexId: string, boundary: 'input' | 'output', issues: ValidationIssue[]);
}
