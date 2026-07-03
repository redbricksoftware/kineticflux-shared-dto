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
