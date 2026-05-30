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
  if (!(e instanceof Error)) return false;
  // Error carries the IKFError duck-typed props at runtime but not in its static
  // type; assert through `unknown` (Error and Record don't statically overlap).
  const candidate = e as unknown as Record<string, unknown>;
  return (
    typeof candidate.code === 'string' &&
    typeof candidate.retryable === 'boolean' &&
    typeof candidate.toJSON === 'function'
  );
}
