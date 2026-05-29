import { HttpException } from '@nestjs/common';
import { HttpErrorCodeENUM } from '../enums/httpErrorCode.enum.js';
import type { IKFError, KFErrorJSON } from './kf-error.js';

export const HTTP_STATUS_MAP: Record<HttpErrorCodeENUM, number> = {
  [HttpErrorCodeENUM.HTTP_NOT_FOUND]: 404,
  [HttpErrorCodeENUM.HTTP_FORBIDDEN]: 403,
  [HttpErrorCodeENUM.HTTP_UNAUTHORIZED]: 401,
  [HttpErrorCodeENUM.HTTP_BAD_REQUEST]: 400,
  [HttpErrorCodeENUM.HTTP_CONFLICT]: 409,
  [HttpErrorCodeENUM.HTTP_INTERNAL]: 500,
};

export class KFHttpError extends HttpException implements IKFError {
  readonly code: HttpErrorCodeENUM;
  readonly retryable: boolean = false;
  readonly userMessage: string;

  constructor(code: HttpErrorCodeENUM, userMessage: string, opts?: { cause?: unknown }) {
    super(userMessage, HTTP_STATUS_MAP[code]);
    this.name = 'KFHttpError';
    this.code = code;
    this.userMessage = userMessage;
    if (opts?.cause) this.cause = opts.cause;
  }

  toJSON(): KFErrorJSON {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      retryable: this.retryable,
      userMessage: this.userMessage,
    };
  }
}
