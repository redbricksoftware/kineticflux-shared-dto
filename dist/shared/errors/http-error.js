"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KFHttpError = exports.HTTP_STATUS_MAP = void 0;
const common_1 = require("@nestjs/common");
const httpErrorCode_enum_1 = require("../enums/httpErrorCode.enum");
exports.HTTP_STATUS_MAP = {
    [httpErrorCode_enum_1.HttpErrorCodeENUM.HTTP_NOT_FOUND]: 404,
    [httpErrorCode_enum_1.HttpErrorCodeENUM.HTTP_FORBIDDEN]: 403,
    [httpErrorCode_enum_1.HttpErrorCodeENUM.HTTP_UNAUTHORIZED]: 401,
    [httpErrorCode_enum_1.HttpErrorCodeENUM.HTTP_BAD_REQUEST]: 400,
    [httpErrorCode_enum_1.HttpErrorCodeENUM.HTTP_CONFLICT]: 409,
    [httpErrorCode_enum_1.HttpErrorCodeENUM.HTTP_INTERNAL]: 500,
};
class KFHttpError extends common_1.HttpException {
    code;
    retryable = false;
    userMessage;
    constructor(code, userMessage, opts) {
        super(userMessage, exports.HTTP_STATUS_MAP[code]);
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
exports.KFHttpError = KFHttpError;
