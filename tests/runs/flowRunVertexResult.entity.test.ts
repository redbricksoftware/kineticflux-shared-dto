// Tests for VertexSkipReason type and FlowRunVertexResult entity.
// VertexSkipReason is a pure TypeScript string-literal union (no runtime array),
// so the compile-time assignability check IS the "fail before" state — the
// type assignment below will fail to compile until 'conditional-branch-not-taken'
// is added to VertexSkipReason. The runtime assertion that follows confirms the
// value round-trips correctly through the field.
import { getMetadataArgsStorage } from 'typeorm';
import { FlowRunVertexResult } from '../../src/runs/flowRunVertexResult.entity.js';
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

describe('FlowRunVertexResult.loopIterationPath', () => {
  // The svc migration must match this declaration exactly: nullable text.
  // iterationIndex stays an int column alongside it (display value); the path
  // is the nested-loop upsert-key discriminator.
  it('is declared as a nullable text column, and iterationIndex is unchanged', () => {
    const cols = getMetadataArgsStorage().columns.filter((c) => c.target === FlowRunVertexResult);
    const path = cols.find((c) => c.propertyName === 'loopIterationPath');
    expect(path).toBeDefined();
    expect(path?.options.type).toBe('text');
    expect(path?.options.nullable).toBe(true);

    const iterationIndex = cols.find((c) => c.propertyName === 'iterationIndex');
    expect(iterationIndex?.options.type).toBe('int');
    expect(iterationIndex?.options.nullable).toBe(true);
  });
});
