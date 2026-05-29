export class KFError extends Error {
    retryable;
    userMessage;
    constructor(message, opts) {
        super(message);
        this.name = this.constructor.name;
        this.retryable = opts?.retryable ?? false;
        this.userMessage = opts?.userMessage;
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
export function isKFError(e) {
    return (e instanceof Error &&
        typeof e.code === 'string' &&
        typeof e.retryable === 'boolean' &&
        typeof e.toJSON === 'function');
}
