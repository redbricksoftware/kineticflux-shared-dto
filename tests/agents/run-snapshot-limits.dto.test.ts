/**
 * FU#13: RunSnapshotDto grows an optional `limits` namespace carrying per-run
 * engine limits resolved by svc. It is additive and optional in BOTH skew
 * directions: an old agent ignores the extra key, and a new agent tolerates a
 * snapshot from an svc that does not yet send it.
 */
import 'reflect-metadata';
import { plainToInstance, instanceToPlain } from 'class-transformer';
import { validate } from 'class-validator';
import {
  RunSnapshotDto,
  RunSnapshotLimitsDto,
  RunSnapshotFlowRunDto,
  RunSnapshotFlowDto,
  RunSnapshotActorContextDto,
} from '../../src/agents/dto/run-snapshot.dto.js';

function buildSnapshot(limits?: RunSnapshotLimitsDto): RunSnapshotDto {
  const flowRun = new RunSnapshotFlowRunDto();
  flowRun.flowRunId = 'run-1';
  flowRun.flowId = 'flow-1';
  flowRun.organizationId = 'org-1';
  flowRun.inputs = {};
  flowRun.timeoutSeconds = 300;
  flowRun.attempt = 1;
  flowRun.maxRetries = 3;

  const flow = new RunSnapshotFlowDto();
  flow.flowId = 'flow-1';
  flow.name = 'My Flow';
  flow.data = { nodes: [], edges: [] };

  const actorContext = new RunSnapshotActorContextDto();
  actorContext.userId = 'user-1';
  actorContext.organizationId = 'org-1';

  const snapshot = new RunSnapshotDto();
  snapshot.flowRun = flowRun;
  snapshot.flow = flow;
  snapshot.actorContext = actorContext;
  snapshot.resolvedSecrets = {};
  if (limits) snapshot.limits = limits;
  return snapshot;
}

describe('RunSnapshotDto.limits (FU#13)', () => {
  it('survives JSON serialization so the agent can read it off the wire', () => {
    const limits = new RunSnapshotLimitsDto();
    limits.schemaValidateTimeoutMs = 250;

    const json = JSON.parse(JSON.stringify(buildSnapshot(limits))) as Record<string, unknown>;

    expect(json.limits).toEqual({ schemaValidateTimeoutMs: 250 });
  });

  it('survives instanceToPlain the same way', () => {
    const limits = new RunSnapshotLimitsDto();
    limits.schemaValidateTimeoutMs = 250;

    expect(instanceToPlain(buildSnapshot(limits)).limits).toEqual({ schemaValidateTimeoutMs: 250 });
  });

  it('is absent (not null) on a snapshot that omits it — old-svc skew', () => {
    const json = JSON.parse(JSON.stringify(buildSnapshot())) as Record<string, unknown>;

    expect('limits' in json).toBe(false);
  });

  it('accepts an in-range value', async () => {
    const dto = plainToInstance(RunSnapshotLimitsDto, { schemaValidateTimeoutMs: 250 });
    await expect(validate(dto)).resolves.toEqual([]);
  });

  it('accepts an omitted value', async () => {
    const dto = plainToInstance(RunSnapshotLimitsDto, {});
    await expect(validate(dto)).resolves.toEqual([]);
  });

  it('rejects a below-min value', async () => {
    const dto = plainToInstance(RunSnapshotLimitsDto, { schemaValidateTimeoutMs: 9 });
    const errors = await validate(dto);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('schemaValidateTimeoutMs');
  });

  it('rejects an above-max value', async () => {
    const dto = plainToInstance(RunSnapshotLimitsDto, { schemaValidateTimeoutMs: 5001 });
    const errors = await validate(dto);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('schemaValidateTimeoutMs');
  });

  it('rejects a non-integer value', async () => {
    const dto = plainToInstance(RunSnapshotLimitsDto, { schemaValidateTimeoutMs: 250.5 });
    const errors = await validate(dto);
    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('schemaValidateTimeoutMs');
  });

  it('validates the nested limits object through the parent DTO', async () => {
    const parent = plainToInstance(RunSnapshotDto, {
      flowRun: {},
      flow: {},
      actorContext: {},
      resolvedSecrets: {},
      limits: { schemaValidateTimeoutMs: 99_999 },
    });
    const errors = await validate(parent);
    const limitsError = errors.find((e) => e.property === 'limits');
    expect(limitsError).toBeDefined();
  });
});
