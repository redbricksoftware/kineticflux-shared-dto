import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { InternalPlatformEventPostBodyDTO } from '../../src/platform/internalPlatformEvent.dto.js';

const VALID_BASE = {
  eventName: 'token.budget.exceeded',
  occurredAt: new Date().toISOString(),
};

function validateEvent(eventName: string) {
  const dto = plainToInstance(InternalPlatformEventPostBodyDTO, {
    eventName,
    payload: { ok: true },
    occurredAt: new Date().toISOString(),
  });
  return validateSync(dto).filter((e) => e.property === 'eventName');
}

// shared-dto-08-F2: EVENT_NAME_REGEX was /^[a-z][a-z_]*(?:\.[a-z][a-z_]*){1,2}$/ which
// rejected the platform's own camelCase event names. Now allows [A-Za-z0-9_] per segment.
describe('InternalPlatformEventPostBodyDTO — eventName regex (shared-dto-08-F2)', () => {
  it.each([
    'token.budget.exceeded',
    'flow.hardDeleted',
    'connectorInstance.created',
    'run.timedOut',
    'user.platformRole.granted',
    'platform.externalOrgId.updated',
    'eval.run.completed',
  ])('accepts camelCase/dotted name: %s', (name) => {
    expect(validateEvent(name)).toHaveLength(0);
  });

  it.each([
    '',
    'noSegment',
    'UPPERCASE.segment',
    '1starts.with.digit',
    'too.many.dotted.segments',
    '.leading.dot',
    'trailing.dot.',
  ])('rejects invalid name: %s', (name) => {
    expect(validateEvent(name).length).toBeGreaterThan(0);
  });
});

describe('InternalPlatformEventPostBodyDTO — payload JSON size cap', () => {
  const LIMIT_BYTES = 64 * 1024;

  it('passes with a small payload', () => {
    const dto = plainToInstance(InternalPlatformEventPostBodyDTO, {
      ...VALID_BASE,
      payload: { message: 'ok' },
    });
    const errors = validateSync(dto);
    const fieldErrors = errors.filter((e) => e.property === 'payload');
    expect(fieldErrors).toHaveLength(0);
  });

  it('fails when payload serializes to more than 64 KiB', () => {
    // Build a payload whose JSON size exceeds 64 KiB
    const bigPayload = { blob: 'x'.repeat(70 * 1024) };
    const dto = plainToInstance(InternalPlatformEventPostBodyDTO, {
      ...VALID_BASE,
      payload: bigPayload,
    });
    const errors = validateSync(dto);
    const fieldErrors = errors.filter((e) => e.property === 'payload');
    expect(fieldErrors.length).toBeGreaterThan(0);
  });

  it('passes with payload serializing to exactly at/below 64 KiB', () => {
    // Construct a payload whose JSON is at most LIMIT_BYTES bytes.
    // JSON.stringify({blob:''}) = '{"blob":""}' = 11 bytes overhead → content = LIMIT_BYTES - 11 bytes
    const overhead = Buffer.byteLength(JSON.stringify({ blob: '' }), 'utf8');
    const contentLen = LIMIT_BYTES - overhead;
    const atCapPayload = { blob: 'x'.repeat(contentLen) };
    expect(Buffer.byteLength(JSON.stringify(atCapPayload), 'utf8')).toBeLessThanOrEqual(LIMIT_BYTES);
    const dto = plainToInstance(InternalPlatformEventPostBodyDTO, {
      ...VALID_BASE,
      payload: atCapPayload,
    });
    const errors = validateSync(dto);
    const fieldErrors = errors.filter((e) => e.property === 'payload');
    expect(fieldErrors).toHaveLength(0);
  });
});
