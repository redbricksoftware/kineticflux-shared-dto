import { HttpException } from '@nestjs/common';
import { KFHttpError, HTTP_STATUS_MAP } from '../../../src/shared/errors/http-error.js';
import { HttpErrorCodeENUM } from '../../../src/shared/enums/httpErrorCode.enum.js';
import { isKFError } from '../../../src/shared/errors/kf-error.js';

describe('HttpErrorCodeENUM', () => {
  it('HTTP_STATUS_MAP covers every HttpErrorCodeENUM value', () => {
    const allCodes = Object.values(HttpErrorCodeENUM);
    for (const code of allCodes) {
      expect(HTTP_STATUS_MAP).toHaveProperty(code);
      expect(typeof HTTP_STATUS_MAP[code]).toBe('number');
    }
  });
});

describe('HTTP_STATUS_MAP', () => {
  it('maps HTTP_NOT_FOUND to 404', () => {
    expect(HTTP_STATUS_MAP[HttpErrorCodeENUM.HTTP_NOT_FOUND]).toBe(404);
  });

  it('maps HTTP_FORBIDDEN to 403', () => {
    expect(HTTP_STATUS_MAP[HttpErrorCodeENUM.HTTP_FORBIDDEN]).toBe(403);
  });

  it('maps HTTP_UNAUTHORIZED to 401', () => {
    expect(HTTP_STATUS_MAP[HttpErrorCodeENUM.HTTP_UNAUTHORIZED]).toBe(401);
  });

  it('maps HTTP_BAD_REQUEST to 400', () => {
    expect(HTTP_STATUS_MAP[HttpErrorCodeENUM.HTTP_BAD_REQUEST]).toBe(400);
  });

  it('maps HTTP_CONFLICT to 409', () => {
    expect(HTTP_STATUS_MAP[HttpErrorCodeENUM.HTTP_CONFLICT]).toBe(409);
  });

  it('maps HTTP_INTERNAL to 500', () => {
    expect(HTTP_STATUS_MAP[HttpErrorCodeENUM.HTTP_INTERNAL]).toBe(500);
  });
});

describe('KFHttpError', () => {
  describe('instanceof', () => {
    it('is instanceof HttpException', () => {
      const err = new KFHttpError(HttpErrorCodeENUM.HTTP_NOT_FOUND, 'Not found');
      expect(err).toBeInstanceOf(HttpException);
    });

    it('is instanceof Error', () => {
      const err = new KFHttpError(HttpErrorCodeENUM.HTTP_NOT_FOUND, 'Not found');
      expect(err).toBeInstanceOf(Error);
    });
  });

  describe('name', () => {
    it('sets name to KFHttpError', () => {
      const err = new KFHttpError(HttpErrorCodeENUM.HTTP_NOT_FOUND, 'Not found');
      expect(err.name).toBe('KFHttpError');
    });
  });

  describe('HTTP status', () => {
    it.each([
      [HttpErrorCodeENUM.HTTP_NOT_FOUND, 404],
      [HttpErrorCodeENUM.HTTP_FORBIDDEN, 403],
      [HttpErrorCodeENUM.HTTP_UNAUTHORIZED, 401],
      [HttpErrorCodeENUM.HTTP_BAD_REQUEST, 400],
      [HttpErrorCodeENUM.HTTP_CONFLICT, 409],
      [HttpErrorCodeENUM.HTTP_INTERNAL, 500],
    ])('%s maps to status %i', (code, expectedStatus) => {
      const err = new KFHttpError(code, 'message');
      expect(err.getStatus()).toBe(expectedStatus);
    });
  });

  describe('retryable', () => {
    it('is never retryable', () => {
      const err = new KFHttpError(HttpErrorCodeENUM.HTTP_BAD_REQUEST, 'Bad request');
      expect(err.retryable).toBe(false);
    });
  });

  describe('userMessage', () => {
    it('carries userMessage', () => {
      const err = new KFHttpError(HttpErrorCodeENUM.HTTP_NOT_FOUND, 'Resource not found');
      expect(err.userMessage).toBe('Resource not found');
    });
  });

  describe('cause', () => {
    it('preserves cause when provided', () => {
      const cause = new Error('original error');
      const err = new KFHttpError(HttpErrorCodeENUM.HTTP_INTERNAL, 'Internal error', { cause });
      expect(err.cause).toBe(cause);
    });

    it('cause is undefined when not provided', () => {
      const err = new KFHttpError(HttpErrorCodeENUM.HTTP_NOT_FOUND, 'Not found');
      expect(err.cause).toBeUndefined();
    });
  });

  describe('isKFError guard', () => {
    it('passes isKFError guard', () => {
      const err = new KFHttpError(HttpErrorCodeENUM.HTTP_FORBIDDEN, 'Forbidden');
      expect(isKFError(err)).toBe(true);
    });
  });

  describe('toJSON', () => {
    it('returns safe shape without stack or cause', () => {
      const err = new KFHttpError(HttpErrorCodeENUM.HTTP_NOT_FOUND, 'Not found');
      const json = err.toJSON();
      expect(json).toEqual({
        name: 'KFHttpError',
        code: HttpErrorCodeENUM.HTTP_NOT_FOUND,
        message: 'Not found',
        retryable: false,
        userMessage: 'Not found',
      });
      expect(json).not.toHaveProperty('stack');
      expect(json).not.toHaveProperty('cause');
    });

    it('toJSON code matches the enum value', () => {
      const err = new KFHttpError(HttpErrorCodeENUM.HTTP_CONFLICT, 'Conflict');
      const json = err.toJSON();
      expect(json.code).toBe(HttpErrorCodeENUM.HTTP_CONFLICT);
    });
  });
});
