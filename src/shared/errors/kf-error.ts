export interface KFErrorJSON {
  name: string;
  code: string;
  message: string;
  retryable: boolean;
  userMessage?: string;
}

export interface IKFError {
  readonly code: string;
  readonly message: string;
  readonly retryable: boolean;
  readonly userMessage?: string;
  toJSON(): KFErrorJSON;
}

export abstract class KFError extends Error implements IKFError {
  abstract readonly code: string;
  readonly retryable: boolean;
  readonly userMessage?: string;

  constructor(message: string, opts?: { retryable?: boolean; userMessage?: string }) {
    super(message);
    this.name = this.constructor.name;
    this.retryable = opts?.retryable ?? false;
    this.userMessage = opts?.userMessage;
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

export function isKFError(e: unknown): e is IKFError {
  return (
    e instanceof Error &&
    typeof (e as any).code === 'string' &&
    typeof (e as any).retryable === 'boolean' &&
    typeof (e as any).toJSON === 'function'
  );
}
