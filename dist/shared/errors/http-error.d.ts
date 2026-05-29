import { HttpException } from '@nestjs/common';
import { HttpErrorCodeENUM } from '../enums/httpErrorCode.enum.js';
import type { IKFError, KFErrorJSON } from './kf-error.js';
export declare const HTTP_STATUS_MAP: Record<HttpErrorCodeENUM, number>;
export declare class KFHttpError extends HttpException implements IKFError {
    readonly code: HttpErrorCodeENUM;
    readonly retryable: boolean;
    readonly userMessage: string;
    constructor(code: HttpErrorCodeENUM, userMessage: string, opts?: {
        cause?: unknown;
    });
    toJSON(): KFErrorJSON;
}
