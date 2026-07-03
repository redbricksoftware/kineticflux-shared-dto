/**
 * DTO-TEST-006: RunSnapshotDto.resolvedSecrets carries plaintext resolved
 * secrets to on-prem agents and is deliberately @ApiHideProperty-only (NOT
 * @Exclude — see the comment on the field). Nothing previously asserted
 * either direction of that contract, unlike the analogous Agent token-field
 * guard in tests/agents/agent.entity.test.ts.
 */
import 'reflect-metadata';
import { instanceToPlain } from 'class-transformer';
import {
  RunSnapshotDto,
  RunSnapshotFlowRunDto,
  RunSnapshotFlowDto,
  RunSnapshotActorContextDto,
} from '../../src/agents/dto/run-snapshot.dto.js';

function buildSnapshot(): RunSnapshotDto {
  const flowRun = new RunSnapshotFlowRunDto();
  flowRun.flowRunId = 'run-1';
  flowRun.flowId = 'flow-1';
  flowRun.organizationId = 'org-1';
  flowRun.inputs = { foo: 'bar' };
  flowRun.timeoutSeconds = 300;
  flowRun.attempt = 1;
  flowRun.maxRetries = 3;

  const flow = new RunSnapshotFlowDto();
  flow.flowId = 'flow-1';
  flow.name = 'My Flow';
  flow.data = { vertices: [], edges: [] };

  const actorContext = new RunSnapshotActorContextDto();
  actorContext.userId = 'user-1';
  actorContext.organizationId = 'org-1';

  const snapshot = new RunSnapshotDto();
  snapshot.flowRun = flowRun;
  snapshot.flow = flow;
  snapshot.actorContext = actorContext;
  snapshot.resolvedSecrets = { API_KEY: 'super-secret-value' };
  return snapshot;
}

describe('RunSnapshotDto.resolvedSecrets serialization contract (DTO-TEST-006)', () => {
  it('SURVIVES instanceToPlain/JSON serialization — agents depend on this at run time', () => {
    const snapshot = buildSnapshot();
    const plain = instanceToPlain(snapshot);

    expect(plain).toHaveProperty('resolvedSecrets');
    expect(plain.resolvedSecrets).toEqual({ API_KEY: 'super-secret-value' });

    // Also verify the JSON.stringify path an HTTP response actually uses.
    const json = JSON.parse(JSON.stringify(snapshot)) as Record<string, unknown>;
    expect(json).toHaveProperty('resolvedSecrets');
    expect(json.resolvedSecrets).toEqual({ API_KEY: 'super-secret-value' });
  });

  it('keeps the sibling non-secret fields alongside resolvedSecrets', () => {
    const snapshot = buildSnapshot();
    const plain = instanceToPlain(snapshot);

    expect(plain.flowRun).toMatchObject({ flowRunId: 'run-1', organizationId: 'org-1' });
    expect(plain.flow).toMatchObject({ flowId: 'flow-1', name: 'My Flow' });
    expect(plain.actorContext).toMatchObject({ userId: 'user-1', organizationId: 'org-1' });
  });
});
