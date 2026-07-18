import { KFError, isKFError } from '../../../src/shared/errors/kf-error.js';
import { EngineError, EngineValidationError, ValidationIssue } from '../../../src/shared/errors/engine-error.js';
import { EngineErrorCodeENUM } from '../../../src/shared/enums/engineErrorCode.enum.js';

describe('EngineErrorCodeENUM', () => {
  it('has all 7 values', () => {
    expect(Object.values(EngineErrorCodeENUM)).toEqual([
      'ENGINE_CYCLE_DETECTED',
      'ENGINE_MISSING_INPUT',
      'ENGINE_MALFORMED_SCHEMA',
      'ENGINE_VALIDATION_FAILED',
      'ENGINE_VERTEX_FAILED',
      'ENGINE_VERTEX_TIMEOUT',
      'ENGINE_INVALID_GRAPH',
    ]);
  });

  it('each value equals its key', () => {
    for (const [key, value] of Object.entries(EngineErrorCodeENUM)) {
      expect(value).toBe(key);
    }
  });
});

describe('EngineError', () => {
  describe('inheritance', () => {
    it('is instanceof Error', () => {
      const err = new EngineError(EngineErrorCodeENUM.ENGINE_INVALID_GRAPH, 'bad graph');
      expect(err).toBeInstanceOf(Error);
    });

    it('is instanceof KFError', () => {
      const err = new EngineError(EngineErrorCodeENUM.ENGINE_INVALID_GRAPH, 'bad graph');
      expect(err).toBeInstanceOf(KFError);
    });

    it('is instanceof EngineError', () => {
      const err = new EngineError(EngineErrorCodeENUM.ENGINE_INVALID_GRAPH, 'bad graph');
      expect(err).toBeInstanceOf(EngineError);
    });
  });

  describe('code', () => {
    it('sets code from the enum', () => {
      const err = new EngineError(EngineErrorCodeENUM.ENGINE_CYCLE_DETECTED, 'cycle');
      expect(err.code).toBe(EngineErrorCodeENUM.ENGINE_CYCLE_DETECTED);
    });

    it('sets code to ENGINE_MISSING_INPUT', () => {
      const err = new EngineError(EngineErrorCodeENUM.ENGINE_MISSING_INPUT, 'missing');
      expect(err.code).toBe('ENGINE_MISSING_INPUT');
    });
  });

  describe('retryable', () => {
    it('is always false', () => {
      const err = new EngineError(EngineErrorCodeENUM.ENGINE_VERTEX_FAILED, 'vertex failed');
      expect(err.retryable).toBe(false);
    });
  });

  describe('userMessage', () => {
    it('is undefined (never set)', () => {
      const err = new EngineError(EngineErrorCodeENUM.ENGINE_MALFORMED_SCHEMA, 'bad schema');
      expect(err.userMessage).toBeUndefined();
    });
  });

  describe('cause', () => {
    it('preserves cause when provided', () => {
      const cause = new Error('root cause');
      const err = new EngineError(EngineErrorCodeENUM.ENGINE_VERTEX_FAILED, 'vertex failed', { cause });
      expect((err as { cause?: unknown }).cause).toBe(cause);
    });

    it('does not set cause when not provided', () => {
      const err = new EngineError(EngineErrorCodeENUM.ENGINE_VERTEX_FAILED, 'vertex failed');
      expect((err as { cause?: unknown }).cause).toBeUndefined();
    });

    it('preserves non-Error cause', () => {
      const cause = { detail: 'something went wrong' };
      const err = new EngineError(EngineErrorCodeENUM.ENGINE_VERTEX_FAILED, 'vertex failed', { cause });
      expect((err as { cause?: unknown }).cause).toBe(cause);
    });
  });

  describe('isKFError', () => {
    it('passes isKFError guard', () => {
      const err = new EngineError(EngineErrorCodeENUM.ENGINE_INVALID_GRAPH, 'invalid');
      expect(isKFError(err)).toBe(true);
    });
  });

  describe('toJSON', () => {
    it('returns safe shape without stack or cause', () => {
      const err = new EngineError(EngineErrorCodeENUM.ENGINE_CYCLE_DETECTED, 'cycle detected');
      const json = err.toJSON();
      expect(json).toEqual({
        name: 'EngineError',
        code: 'ENGINE_CYCLE_DETECTED',
        message: 'cycle detected',
        retryable: false,
        userMessage: undefined,
      });
      expect(json).not.toHaveProperty('stack');
      expect(json).not.toHaveProperty('cause');
    });
  });

  describe('name', () => {
    it('sets name to EngineError', () => {
      const err = new EngineError(EngineErrorCodeENUM.ENGINE_INVALID_GRAPH, 'test');
      expect(err.name).toBe('EngineError');
    });
  });
});

describe('EngineValidationError', () => {
  const sampleIssues: ValidationIssue[] = [
    { path: ['inputs', 'url'], message: 'Required' },
    { path: ['inputs', 0, 'value'], message: 'Must be a string' },
  ];

  describe('inheritance', () => {
    it('is instanceof EngineError', () => {
      const err = new EngineValidationError('v1', 'input', sampleIssues);
      expect(err).toBeInstanceOf(EngineError);
    });

    it('is instanceof KFError', () => {
      const err = new EngineValidationError('v1', 'input', sampleIssues);
      expect(err).toBeInstanceOf(KFError);
    });

    it('is instanceof EngineValidationError', () => {
      const err = new EngineValidationError('v1', 'input', sampleIssues);
      expect(err).toBeInstanceOf(EngineValidationError);
    });
  });

  describe('code', () => {
    it('always uses ENGINE_VALIDATION_FAILED', () => {
      const err = new EngineValidationError('v1', 'output', sampleIssues);
      expect(err.code).toBe(EngineErrorCodeENUM.ENGINE_VALIDATION_FAILED);
    });
  });

  describe('vertexId', () => {
    it('stores the provided vertexId', () => {
      const err = new EngineValidationError('vertex-abc', 'input', sampleIssues);
      expect(err.vertexId).toBe('vertex-abc');
    });
  });

  describe('boundary', () => {
    it('stores input boundary', () => {
      const err = new EngineValidationError('v1', 'input', sampleIssues);
      expect(err.boundary).toBe('input');
    });

    it('stores output boundary', () => {
      const err = new EngineValidationError('v1', 'output', sampleIssues);
      expect(err.boundary).toBe('output');
    });
  });

  describe('issues', () => {
    it('carries the provided issues array', () => {
      const err = new EngineValidationError('v1', 'input', sampleIssues);
      expect(err.issues).toBe(sampleIssues);
    });

    it('handles empty issues array', () => {
      const err = new EngineValidationError('v1', 'input', []);
      expect(err.issues).toEqual([]);
    });
  });

  describe('message formatting', () => {
    it('includes vertexId in message', () => {
      const err = new EngineValidationError('my-vertex', 'input', sampleIssues);
      expect(err.message).toContain("'my-vertex'");
    });

    it('includes boundary in message', () => {
      const err = new EngineValidationError('v1', 'output', sampleIssues);
      expect(err.message).toContain('(output)');
    });

    it('formats issue paths and messages joined by semicolons', () => {
      const err = new EngineValidationError('v1', 'input', sampleIssues);
      expect(err.message).toContain('inputs.url: Required');
      expect(err.message).toContain('inputs.0.value: Must be a string');
    });

    it('formats message correctly for single issue', () => {
      const issue: ValidationIssue = { path: ['inputs', 'prompt'], message: 'Too short' };
      const err = new EngineValidationError('v2', 'input', [issue]);
      expect(err.message).toBe(
        "Validation failed at vertex 'v2' (input): inputs.prompt: Too short",
      );
    });

    it('produces empty path segment for empty path array', () => {
      const issue: ValidationIssue = { path: [], message: 'Root error' };
      const err = new EngineValidationError('v1', 'input', [issue]);
      expect(err.message).toContain(': Root error');
    });
  });

  describe('retryable', () => {
    it('is always false', () => {
      const err = new EngineValidationError('v1', 'input', sampleIssues);
      expect(err.retryable).toBe(false);
    });
  });

  describe('isKFError', () => {
    it('passes isKFError guard', () => {
      const err = new EngineValidationError('v1', 'input', sampleIssues);
      expect(isKFError(err)).toBe(true);
    });
  });

  describe('toJSON', () => {
    it('returns safe shape with ENGINE_VALIDATION_FAILED code', () => {
      const issue: ValidationIssue = { path: ['inputs', 'url'], message: 'Required' };
      const err = new EngineValidationError('v1', 'input', [issue]);
      const json = err.toJSON();
      expect(json.code).toBe('ENGINE_VALIDATION_FAILED');
      expect(json.retryable).toBe(false);
      expect(json.name).toBe('EngineValidationError');
      expect(json).not.toHaveProperty('stack');
      expect(json).not.toHaveProperty('cause');
    });
  });
});
