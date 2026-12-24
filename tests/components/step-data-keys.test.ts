import { STEP_DATA_KEYS } from '../../src/components/component-node.dto.js';
import { VERTEX_SAMPLE_OUTPUTS_KEY } from '../../src/components/component-sample.dto.js';
import type { ComponentChangelogEntry } from '../../src/components/component-changelog.dto.js';
import { RESERVED_NODE_DATA_KEYS } from '../../src/templates/templateFieldClassification.js';

describe('STEP_DATA_KEYS', () => {
  it('has every key of a step that is no input, so that no update of a component drops one (runner-161-04)', () => {
    expect([...STEP_DATA_KEYS].sort()).toEqual([VERTEX_SAMPLE_OUTPUTS_KEY, 'componentId', 'componentVersion', 'config', 'errorPolicy']);
  });

  it('has all keys that the template classifier skips, which must not grow with it', () => {
    for (const key of RESERVED_NODE_DATA_KEYS) expect(STEP_DATA_KEYS.has(key)).toBe(true);
    // A captured sample holds data of a real run and must be classified.
    expect(RESERVED_NODE_DATA_KEYS.has(VERTEX_SAMPLE_OUTPUTS_KEY)).toBe(false);
  });
});

it('a changelog entry says what happens to a saved step', () => {
  const entry: ComponentChangelogEntry = { version: 2, breaking: true, upgrade: 'decide', summary: 's', releasedAt: '2026-12-23' };
  expect(entry.upgrade).toBe('decide');
});
