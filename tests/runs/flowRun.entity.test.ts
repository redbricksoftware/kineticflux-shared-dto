/**
 * DTO-PERF-003: flow_runs has two composite indexes leading with organizationId
 * (and one leading with organizationId+flowId) that already exist in the
 * physical schema (svc InitialSchema baseline — ix_flow_runs_org_enqueued /
 * ix_flow_runs_org_flow_enqueued) but were never declared on the FlowRun
 * entity. Without them, `migration:generate` would have proposed DROPPING
 * two live, load-bearing indexes (entity<->DDL drift, same class as
 * DTO-ARCH-010). This pins the entity metadata — including the exact names,
 * so TypeORM's schema diff can't see a false "rename" either.
 */
import 'reflect-metadata';
import { instanceToPlain } from 'class-transformer';
import { getMetadataArgsStorage } from 'typeorm';
import { FlowRun } from '../../src/runs/flowRun.entity.js';

describe('FlowRun entity — organizationId/flowId-leading indexes (DTO-PERF-003)', () => {
  const indices = getMetadataArgsStorage().indices.filter((i) => i.target === FlowRun);

  it('declares ix_flow_runs_org_enqueued on (organizationId, enqueuedAt)', () => {
    const idx = indices.find((i) => i.name === 'ix_flow_runs_org_enqueued');
    expect(idx).toBeDefined();
    expect(idx?.columns).toEqual(['organizationId', 'enqueuedAt']);
  });

  it('declares ix_flow_runs_org_flow_enqueued on (organizationId, flowId, enqueuedAt)', () => {
    const idx = indices.find((i) => i.name === 'ix_flow_runs_org_flow_enqueued');
    expect(idx).toBeDefined();
    expect(idx?.columns).toEqual(['organizationId', 'flowId', 'enqueuedAt']);
  });
});

/**
 * WEB-ARCH-003: flowVersionNumber is a declared, typed field on FlowRun instead of
 * an undeclared cross-service contract read/written via independent structural
 * casts on svc (producer) and web (consumer). It is intentionally NOT a persisted
 * column — it's a run-detail-only projection of the joined flowVersion relation's
 * versionNumber, populated at read time by svc's run-detail query.
 */
describe('FlowRun entity — flowVersionNumber (WEB-ARCH-003)', () => {
  const columns = getMetadataArgsStorage().columns.filter((c) => c.target === FlowRun);

  it('is NOT registered as a TypeORM column (transient, read-time-populated only)', () => {
    const col = columns.find((c) => c.propertyName === 'flowVersionNumber');
    expect(col).toBeUndefined();
  });

  it('is assignable as an optional number on a FlowRun instance', () => {
    const run = new FlowRun();
    expect(run.flowVersionNumber).toBeUndefined();
    run.flowVersionNumber = 3;
    expect(run.flowVersionNumber).toBe(3);
  });

  it('keeps unwrittenNonce to the runner: nullable, and never loaded by default', () => {
    const col = getMetadataArgsStorage().columns.find((c) => c.target === FlowRun && c.propertyName === 'unwrittenNonce');
    expect(col?.options).toMatchObject({ type: 'text', nullable: true, select: false });
  });
});

describe('FlowRun entity: what only svc and the runner may see (svc-1021-02)', () => {
  it('leaves the nonce out of an answer, and never loads the place of the inputs by default', () => {
    const run = Object.assign(new FlowRun(), { flowRunId: 'r', enqueueNonce: 'n' });
    expect(instanceToPlain(run)).toEqual({ flowRunId: 'r' });
    const key = getMetadataArgsStorage().columns.find((c) => c.target === FlowRun && c.propertyName === 'offloadedInputsKey');
    expect(key?.options).toMatchObject({ nullable: true, select: false });
  });

  it.each(['preparedGraph', 'stepSetId', 'cancelRequestedAt'])('never loads %s by default', (name) => {
    const col = getMetadataArgsStorage().columns.find((c) => c.target === FlowRun && c.propertyName === name);
    expect(col?.options).toMatchObject({ nullable: true, select: false });
  });

  it('does not store why a run waits', () => {
    expect(getMetadataArgsStorage().columns.find((c) => c.target === FlowRun && c.propertyName === 'waitingForSteps')).toBeUndefined();
  });
});
