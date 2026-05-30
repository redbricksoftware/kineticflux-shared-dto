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
    if (!(e instanceof Error))
        return false;
    // Error carries the IKFError duck-typed props at runtime but not in its static
    // type; assert through `unknown` (Error and Record don't statically overlap).
    const candidate = e;
    return (typeof candidate.code === 'string' &&
        typeof candidate.retryable === 'boolean' &&
        typeof candidate.toJSON === 'function');
}
