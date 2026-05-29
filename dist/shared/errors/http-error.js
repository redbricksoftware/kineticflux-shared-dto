import { HttpException } from '@nestjs/common';
import { HttpErrorCodeENUM } from '../enums/httpErrorCode.enum.js';
export const HTTP_STATUS_MAP = {
    [HttpErrorCodeENUM.HTTP_NOT_FOUND]: 404,
    [HttpErrorCodeENUM.HTTP_FORBIDDEN]: 403,
    [HttpErrorCodeENUM.HTTP_UNAUTHORIZED]: 401,
    [HttpErrorCodeENUM.HTTP_BAD_REQUEST]: 400,
    [HttpErrorCodeENUM.HTTP_CONFLICT]: 409,
    [HttpErrorCodeENUM.HTTP_INTERNAL]: 500,
};
export class KFHttpError extends HttpException {
    code;
    retryable = false;
    userMessage;
    constructor(code, userMessage, opts) {
        super(userMessage, HTTP_STATUS_MAP[code]);
        this.name = 'KFHttpError';
        this.code = code;
        this.userMessage = userMessage;
        if (opts?.cause)
            this.cause = opts.cause;
    }
    toJSON() {
        return {
            name: this.name,
            code: this.code,
            message: this.message,
            retryable: this.retryable,
            userMessage: this.userMessage,
        };
    }
}
