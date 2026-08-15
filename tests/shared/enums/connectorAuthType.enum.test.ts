import { ConnectorAuthTypeENUM } from '../../../src/shared/enums/connectorAuthType.enum.js';

// connectoraut-1-3: ConnectorAuthTypeENUM is a large (70+ member) string enum
// with no test locking its own invariants. These assertions catch the two
// mechanical mistakes a hand-edit can introduce: a member whose string value
// drifts from its key (breaks the `KEY = 'KEY'` convention every consumer
// relies on when it reads the enum value back off a DB row / wire payload), and
// two members colliding on the same string value (silently aliases two auth
// types). The enum values are the on-the-wire discriminants for the connector
// credential materialiser, so either mistake is a real bug, not a style nit.
describe('ConnectorAuthTypeENUM — self-invariants', () => {
  // String enums do not get TS reverse-mapping, so Object.entries yields
  // exactly one [name, value] pair per declared member. Cast to [string,
  // string] so the value compares cleanly against the string key below.
  const entries = Object.entries(ConnectorAuthTypeENUM) as [string, string][];

  it('enumerates its members (guards against a vacuous iteration)', () => {
    // Non-vacuity anchor: if the enum somehow enumerated nothing, the two
    // invariant checks below would pass trivially — this makes that fail loud.
    expect(entries.length).toBeGreaterThan(0);
  });

  it("every member's key equals its string value (KEY = 'KEY' convention)", () => {
    const violations = entries.filter(([key, value]) => key !== value);
    expect(violations).toEqual([]);
  });

  it('no two members share the same string value', () => {
    const values = entries.map(([, value]) => value);
    const duplicates = values.filter((value, index) => values.indexOf(value) !== index);
    expect(duplicates).toEqual([]);
    expect(new Set(values).size).toBe(values.length);
  });
});
