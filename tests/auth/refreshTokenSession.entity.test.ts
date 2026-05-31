/**
 * Tests for RefreshTokenSession entity index coverage.
 * Audit ref: 2026-05-29-shared-dto.md HIGH-3
 */
import 'reflect-metadata';
import { getMetadataArgsStorage } from 'typeorm';
import { RefreshTokenSession } from '../../src/auth/refreshTokenSession.entity.js';

describe('RefreshTokenSession entity', () => {
  it('has an @Index on the user relation (userId FK)', () => {
    const storage = getMetadataArgsStorage();
    const indices = storage.indices.filter((i) => i.target === RefreshTokenSession);
    const hasUserIndex = indices.some(
      (i) =>
        i.name === 'idx_refresh_token_sessions_user_id' ||
        // Also accept column-level @Index() that TypeORM names automatically
        (Array.isArray(i.columns) && (i.columns as string[]).includes('user')) ||
        i.name === 'idx_refresh_token_sessions_user_id',
    );
    expect(hasUserIndex).toBe(true);
  });
});
