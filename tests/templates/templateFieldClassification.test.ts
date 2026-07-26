import { VERTEX_SAMPLE_OUTPUTS_KEY, VertexSampleSourceENUM, type VertexOutputSampleDTO } from '../../src/components/component-sample.dto.js';
import { InputTypeENUM } from '../../src/shared/enums/inputType.enum.js';
import {
  LOCKED_INPUT_TYPES,
  RESERVED_NODE_DATA_KEYS,
  isServerAuthoritativeStrip,
  scrubVertexSamplesForTemplate,
} from '../../src/templates/templateFieldClassification.js';

// Parity pin (WS-7 Task 2 follow-up): svc `templateFieldClassifier.ts` and web
// `scanFields.ts` hand-sync this exact set today. This test locks the CURRENT
// set so that if either duplicate (pre-migration) or a future single consumer
// drifts from what shared-dto exports, the drift is loud here first.
describe('LOCKED_INPUT_TYPES (RUN-SEC template field classification)', () => {
  it('contains exactly SECRET, SECRET_FILE, CONNECTOR_INSTANCE — no more, no fewer', () => {
    expect(LOCKED_INPUT_TYPES.size).toBe(3);
    expect(LOCKED_INPUT_TYPES.has(InputTypeENUM.SECRET)).toBe(true);
    expect(LOCKED_INPUT_TYPES.has(InputTypeENUM.SECRET_FILE)).toBe(true);
    expect(LOCKED_INPUT_TYPES.has(InputTypeENUM.CONNECTOR_INSTANCE)).toBe(true);
  });

  it('excludes every other InputTypeENUM member', () => {
    const nonLocked = Object.values(InputTypeENUM).filter(
      (t) => t !== InputTypeENUM.SECRET && t !== InputTypeENUM.SECRET_FILE && t !== InputTypeENUM.CONNECTOR_INSTANCE,
    );
    expect(nonLocked.length).toBeGreaterThan(0); // sanity: the enum has other members
    for (const t of nonLocked) {
      expect(LOCKED_INPUT_TYPES.has(t)).toBe(false);
    }
  });
});

describe('RESERVED_NODE_DATA_KEYS (RUN-SEC template field classification)', () => {
  it('contains exactly componentId, componentVersion, errorPolicy — no more, no fewer', () => {
    expect(RESERVED_NODE_DATA_KEYS.size).toBe(3);
    expect(RESERVED_NODE_DATA_KEYS.has('componentId')).toBe(true);
    expect(RESERVED_NODE_DATA_KEYS.has('componentVersion')).toBe(true);
    expect(RESERVED_NODE_DATA_KEYS.has('errorPolicy')).toBe(true);
  });

  it('does not flag an arbitrary component input name as reserved', () => {
    expect(RESERVED_NODE_DATA_KEYS.has('apiKey')).toBe(false);
    expect(RESERVED_NODE_DATA_KEYS.has('url')).toBe(false);
  });

  it('does NOT contain __sampleOutputs — reserved means "kept verbatim", the opposite of what that key needs', () => {
    // Guards the tempting one-line "fix" for SVC-SEC-171: under the blanker's
    // denylist model, membership here would make captured run data ship for sure.
    expect(RESERVED_NODE_DATA_KEYS.has(VERTEX_SAMPLE_OUTPUTS_KEY)).toBe(false);
  });
});

// ── SVC-SEC-171: captured-run sample data must not cross an org boundary ─────
describe('scrubVertexSamplesForTemplate', () => {
  const authored: VertexOutputSampleDTO = {
    label: 'Example new hire',
    data: { name: 'Jane Example', id: 1 },
    source: VertexSampleSourceENUM.USER_PASTED,
  };
  const captured: VertexOutputSampleDTO = {
    label: 'From last run',
    data: { ssn: '123-45-6789', salary: 195000 },
    source: VertexSampleSourceENUM.CAPTURED_RUN,
    capturedFromRunId: '018f4e2a-1b2c-7d3e-8f90-1a2b3c4d5e6f',
    capturedAt: '2026-07-20T10:00:00.000Z',
  };

  it('drops a CAPTURED_RUN sample and keeps the hand-authored one', () => {
    const r = scrubVertexSamplesForTemplate([authored, captured]);
    expect(r.retained).toEqual([authored]);
    expect(r.removedCount).toBe(1);
    expect(r.changed).toBe(true);
  });

  it('reports no change when every sample is hand-authored (the authoring aid survives)', () => {
    const r = scrubVertexSamplesForTemplate([authored, authored]);
    expect(r.retained).toHaveLength(2);
    expect(r.removedCount).toBe(0);
    expect(r.changed).toBe(false);
  });

  it('retains nothing when every sample was captured, so the caller drops the key', () => {
    const r = scrubVertexSamplesForTemplate([captured, captured]);
    expect(r.retained).toEqual([]);
    expect(r.changed).toBe(true);
  });

  it('fails closed on a USER_PASTED entry that still carries capture provenance', () => {
    const mislabelled = { ...captured, source: VertexSampleSourceENUM.USER_PASTED };
    expect(scrubVertexSamplesForTemplate([mislabelled]).retained).toEqual([]);
  });

  it('fails closed on entries with a missing, unknown, or non-object shape', () => {
    const r = scrubVertexSamplesForTemplate([{ label: 'x', data: {} }, { source: 'SOMETHING_NEW', data: {} }, 'not-an-object', null]);
    expect(r.retained).toEqual([]);
    expect(r.removedCount).toBe(4);
  });

  it('treats a non-array stored value as malformed and tells the caller to drop the key', () => {
    expect(scrubVertexSamplesForTemplate({ nope: true }).changed).toBe(true);
    expect(scrubVertexSamplesForTemplate(undefined).retained).toEqual([]);
  });

  it('does not mutate the input array or its entries', () => {
    const input = [authored, captured];
    const snapshot = JSON.parse(JSON.stringify(input)) as unknown;
    scrubVertexSamplesForTemplate(input);
    expect(input).toHaveLength(2);
    expect(JSON.parse(JSON.stringify(input))).toEqual(snapshot);
  });
});

describe('isServerAuthoritativeStrip', () => {
  it('strips locked, suspected, and captured-sample kinds; keeps OPTIONAL', () => {
    expect(isServerAuthoritativeStrip('SECRET_LOCKED')).toBe(true);
    expect(isServerAuthoritativeStrip('SECRET_SUSPECTED')).toBe(true);
    expect(isServerAuthoritativeStrip('CAPTURED_SAMPLE')).toBe(true);
    expect(isServerAuthoritativeStrip('OPTIONAL')).toBe(false);
  });
});

