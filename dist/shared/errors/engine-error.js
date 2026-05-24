"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EngineValidationError = exports.EngineError = void 0;
const engineErrorCode_enum_1 = require("../enums/engineErrorCode.enum");
const kf_error_1 = require("./kf-error");
class EngineError extends kf_error_1.KFError {
    code;
    constructor(code, message, opts) {
        super(message, { retryable: false });
        this.code = code;
        if (opts?.cause)
            this.cause = opts.cause;
    }
}
exports.EngineError = EngineError;
class EngineValidationError extends EngineError {
    vertexId;
    boundary;
    issues;
    constructor(vertexId, boundary, issues) {
        super(engineErrorCode_enum_1.EngineErrorCodeENUM.ENGINE_VALIDATION_FAILED, `Validation failed at vertex '${vertexId}' (${boundary}): ${issues
            .map((i) => `${i.path.join('.')}: ${i.message}`)
            .join('; ')}`);
        this.vertexId = vertexId;
        this.boundary = boundary;
        this.issues = issues;
    }
}
exports.EngineValidationError = EngineValidationError;
