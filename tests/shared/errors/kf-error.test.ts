import { KFError, isKFError, KFErrorJSON } from '../../../src/shared/errors/kf-error.js';

class ConcreteKFError extends KFError {
  readonly code = 'TEST_CODE';
  constructor(message: string, opts?: { retryable?: boolean; userMessage?: string }) {
    super(message, opts);
  }
}

describe('KFError', () => {
  describe('name', () => {
    it('sets name to constructor name', () => {
      const err = new ConcreteKFError('test message');
      expect(err.name).toBe('ConcreteKFError');
    });
  });

  describe('retryable', () => {
    it('defaults to false', () => {
      const err = new ConcreteKFError('test message');
      expect(err.retryable).toBe(false);
    });

    it('can be overridden to true', () => {
      const err = new ConcreteKFError('test message', { retryable: true });
      expect(err.retryable).toBe(true);
    });

    it('can be explicitly set to false', () => {
      const err = new ConcreteKFError('test message', { retryable: false });
      expect(err.retryable).toBe(false);
    });
  });

  describe('userMessage', () => {
    it('is undefined when not provided', () => {
      const err = new ConcreteKFError('test message');
      expect(err.userMessage).toBeUndefined();
    });

    it('stores the provided userMessage', () => {
      const err = new ConcreteKFError('test message', { userMessage: 'Human-readable error' });
      expect(err.userMessage).toBe('Human-readable error');
    });
  });

  describe('instanceof', () => {
    it('is instanceof Error', () => {
      const err = new ConcreteKFError('test message');
      expect(err).toBeInstanceOf(Error);
    });

    it('is instanceof KFError', () => {
      const err = new ConcreteKFError('test message');
      expect(err).toBeInstanceOf(KFError);
    });
  });

  describe('toJSON', () => {
    it('returns safe shape with all required fields', () => {
      const err = new ConcreteKFError('test message', { retryable: true, userMessage: 'User msg' });
      const json: KFErrorJSON = err.toJSON();
      expect(json).toEqual({
        name: 'ConcreteKFError',
        code: 'TEST_CODE',
        message: 'test message',
        retryable: true,
        userMessage: 'User msg',
      });
    });

    it('does not include stack in toJSON output', () => {
      const err = new ConcreteKFError('test message');
      const json = err.toJSON();
      expect(json).not.toHaveProperty('stack');
    });

    it('does not include cause in toJSON output', () => {
      const err = new ConcreteKFError('test message');
      const json = err.toJSON();
      expect(json).not.toHaveProperty('cause');
    });

    it('userMessage is undefined when not set', () => {
      const err = new ConcreteKFError('test message');
      const json = err.toJSON();
      expect(json.userMessage).toBeUndefined();
    });
  });
});

describe('isKFError', () => {
  it('returns true for a KFError subclass instance', () => {
    const err = new ConcreteKFError('test message');
    expect(isKFError(err)).toBe(true);
  });

  it('returns false for a plain Error', () => {
    const err = new Error('plain error');
    expect(isKFError(err)).toBe(false);
  });

  it('returns false for a non-Error value (string)', () => {
    expect(isKFError('some string')).toBe(false);
  });

  it('returns false for null', () => {
    expect(isKFError(null)).toBe(false);
  });

  it('returns false for undefined', () => {
    expect(isKFError(undefined)).toBe(false);
  });

  it('returns false for a plain object', () => {
    expect(isKFError({ code: 'X', retryable: false, toJSON: () => ({}) })).toBe(false);
  });

  it('returns false for Error with code but missing retryable', () => {
    const err = new Error('test') as Error & Record<string, unknown>;
    err.code = 'SOME_CODE';
    err.toJSON = () => ({});
    expect(isKFError(err)).toBe(false);
  });

  it('returns false for Error with retryable but missing code', () => {
    const err = new Error('test') as Error & Record<string, unknown>;
    err.retryable = false;
    err.toJSON = () => ({});
    expect(isKFError(err)).toBe(false);
  });

  it('returns false for Error with code and retryable but missing toJSON', () => {
    const err = new Error('test') as Error & Record<string, unknown>;
    err.code = 'SOME_CODE';
    err.retryable = false;
    expect(isKFError(err)).toBe(false);
  });

  it('returns true for duck-typed IKFError (Error with code + retryable + toJSON)', () => {
    const duck = new Error('duck-typed') as Error & Record<string, unknown>;
    duck.code = 'DUCK_CODE';
    duck.retryable = true;
    duck.toJSON = () => ({ name: 'duck', code: 'DUCK_CODE', message: 'duck-typed', retryable: true });
    expect(isKFError(duck)).toBe(true);
  });
});
