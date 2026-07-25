import { InputTypeENUM } from '../../src/shared/enums/inputType.enum.js';
import { LOCKED_INPUT_TYPES, RESERVED_NODE_DATA_KEYS } from '../../src/templates/templateFieldClassification.js';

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
});
