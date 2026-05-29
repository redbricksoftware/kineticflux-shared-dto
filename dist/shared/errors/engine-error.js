import { EngineErrorCodeENUM } from '../enums/engineErrorCode.enum.js';
import { KFError } from './kf-error.js';
export class EngineError extends KFError {
    code;
    constructor(code, message, opts) {
        super(message, { retryable: false });
        this.code = code;
        if (opts?.cause)
            this.cause = opts.cause;
    }
}
export class EngineValidationError extends EngineError {
    vertexId;
    boundary;
    issues;
    constructor(vertexId, boundary, issues) {
        super(EngineErrorCodeENUM.ENGINE_VALIDATION_FAILED, `Validation failed at vertex '${vertexId}' (${boundary}): ${issues
            .map((i) => `${i.path.join('.')}: ${i.message}`)
            .join('; ')}`);
        this.vertexId = vertexId;
        this.boundary = boundary;
        this.issues = issues;
    }
}
