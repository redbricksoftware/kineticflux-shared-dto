import { EngineErrorCodeENUM } from '../enums/engineErrorCode.enum.js';
import { KFError } from './kf-error.js';

export interface ValidationIssue {
  path: (string | number)[];
  message: string;
}

export class EngineError extends KFError {
  readonly code: EngineErrorCodeENUM;

  constructor(code: EngineErrorCodeENUM, message: string, opts?: { cause?: unknown }) {
    super(message, { retryable: false });
    this.code = code;
    if (opts?.cause) this.cause = opts.cause;
  }
}

export class EngineValidationError extends EngineError {
  readonly vertexId: string;
  readonly boundary: 'input' | 'output';
  readonly issues: ValidationIssue[];

  constructor(vertexId: string, boundary: 'input' | 'output', issues: ValidationIssue[]) {
    super(
      EngineErrorCodeENUM.ENGINE_VALIDATION_FAILED,
      `Validation failed at vertex '${vertexId}' (${boundary}): ${issues
        .map((i) => `${i.path.join('.')}: ${i.message}`)
        .join('; ')}`,
    );
    this.vertexId = vertexId;
    this.boundary = boundary;
    this.issues = issues;
  }
}
