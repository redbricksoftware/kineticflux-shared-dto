import { getMetadataArgsStorage } from 'typeorm';
import { Flow } from '../../src/runs/flow.entity.js';
import { FlowDiagnosis } from '../../src/flow-diagnosis/flowDiagnosis.entity.js';
import { FlowDiagnosisStatusENUM } from '../../src/shared/enums/flowDiagnosis.enum.js';
import { FlowRun } from '../../src/runs/flowRun.entity.js';

describe('flow diagnosis types', () => {
  it('enum has UPPERCASE self-valued keys', () => {
    expect(FlowDiagnosisStatusENUM.PENDING).toBe('PENDING');
    expect(FlowDiagnosisStatusENUM.COMPLETED).toBe('COMPLETED');
  });
  it('Flow persists the two opt-in columns with defaults', () => {
    const cols = getMetadataArgsStorage().columns.filter((c) => c.target === Flow);
    const enabled = cols.find((c) => c.propertyName === 'autoDiagnoseEnabled');
    const cooldown = cols.find((c) => c.propertyName === 'autoDiagnoseCooldownHours');
    expect(enabled?.options.default).toBe(false);
    expect(cooldown?.options.default).toBe(1);
  });
  it('FlowDiagnosis persists org/flow/run/signature/status columns', () => {
    const names = getMetadataArgsStorage().columns.filter((c) => c.target === FlowDiagnosis).map((c) => c.propertyName);
    for (const n of ['organizationId', 'flowId', 'flowRunId', 'flowVersionId', 'errorSignature', 'status', 'failReason', 'summary', 'markdown', 'model']) expect(names).toContain(n);
  });
  it('FlowRun.hasDiagnosis is projection-only (no column)', () => {
    expect(getMetadataArgsStorage().columns.some((c) => c.target === FlowRun && c.propertyName === 'hasDiagnosis')).toBe(false);
  });
});
