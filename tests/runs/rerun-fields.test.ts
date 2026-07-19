import { FlowRun } from '../../src/runs/flowRun.entity.js';
import { RerunInputModeENUM, RerunVersionModeENUM } from '../../src/shared/enums/flowRun.enum.js';
import { getMetadataArgsStorage } from 'typeorm';

describe('rerun fields', () => {
  it('exposes the rerun enums with UPPERCASE keys', () => {
    expect(RerunInputModeENUM.ORIGINAL).toBe('ORIGINAL');
    expect(RerunInputModeENUM.NONE).toBe('NONE');
    expect(RerunVersionModeENUM.CURRENT).toBe('CURRENT');
    expect(RerunVersionModeENUM.ORIGINAL).toBe('ORIGINAL');
  });
  it('persists rootFlowRunId as a nullable uuid column with the org-scoped index', () => {
    const col = getMetadataArgsStorage().columns.find((c) => c.target === FlowRun && c.propertyName === 'rootFlowRunId');
    expect(col).toBeDefined();
    expect(col!.options.nullable).toBe(true);
    const idx = getMetadataArgsStorage().indices.find((i) => i.target === FlowRun && Array.isArray(i.columns) && (i.columns as string[]).includes('rootFlowRunId'));
    expect(idx).toBeDefined();
  });
  it('does NOT persist rerunOptions/chainCount (projection-only fields)', () => {
    const cols = getMetadataArgsStorage().columns.filter((c) => c.target === FlowRun);
    expect(cols.some((c) => c.propertyName === 'rerunOptions')).toBe(false);
    expect(cols.some((c) => c.propertyName === 'chainCount')).toBe(false);
  });
});
