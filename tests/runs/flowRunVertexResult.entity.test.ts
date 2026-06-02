// Tests for VertexSkipReason type and FlowRunVertexResult entity.
// VertexSkipReason is a pure TypeScript string-literal union (no runtime array),
// so the compile-time assignability check IS the "fail before" state — the
// type assignment below will fail to compile until 'conditional-branch-not-taken'
// is added to VertexSkipReason. The runtime assertion that follows confirms the
// value round-trips correctly through the field.
import type { VertexSkipReason } from '../../src/runs/flowRunVertexResult.entity.js';

describe('VertexSkipReason', () => {
  it('accepts conditional-branch-not-taken as a valid skip reason (compile + runtime)', () => {
    // Compile-time: this assignment is a type error before the fix.
    const reason: VertexSkipReason = 'conditional-branch-not-taken';
    // Runtime: the value round-trips as the expected literal.
    expect(reason).toBe('conditional-branch-not-taken');
  });

  it('accepts all existing skip reason literals', () => {
    const r1: VertexSkipReason = 'upstream-failed';
    const r2: VertexSkipReason = 'upstream-cancelled';
    const r3: VertexSkipReason = 'reused-from-prior-run';
    expect(r1).toBe('upstream-failed');
    expect(r2).toBe('upstream-cancelled');
    expect(r3).toBe('reused-from-prior-run');
  });

  it('matches the skip reasons present in RunEvent vertex-skipped reason union', () => {
    // The vertex-skipped RunEvent carries an inline reason union that MUST
    // be a subset of VertexSkipReason (consumer persists it there).
    // This test enumerates that inline union explicitly and verifies each
    // literal is assignable to VertexSkipReason at compile time.
    const runEventReasons: VertexSkipReason[] = [
      'upstream-failed',
      'upstream-cancelled',
      'reused-from-prior-run',
      'conditional-branch-not-taken',
    ];
    expect(runEventReasons).toHaveLength(4);
    for (const r of runEventReasons) {
      expect(typeof r).toBe('string');
    }
  });
});
