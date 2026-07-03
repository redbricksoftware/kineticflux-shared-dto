/**
 * DTO-ARCH-010: Flow.executionTargetAgentId had a bare @Column + @Index with
 * no @ManyToOne(Agent)/@JoinColumn, even though svc's baseline migration
 * creates a real FK_flows_agent constraint on that column. Entity metadata
 * disagreed with the live schema (schema-diff tooling would have proposed
 * DROPPING the FK). This pins the relation so that drift can't silently
 * return.
 */
import 'reflect-metadata';
import { getMetadataArgsStorage } from 'typeorm';
import { Flow } from '../../src/runs/flow.entity.js';
import { Agent } from '../../src/agents/agent.entity.js';

describe('Flow entity — executionTargetAgent relation (DTO-ARCH-010)', () => {
  it('declares a relation on executionTargetAgent joined via executionTargetAgentId', () => {
    const storage = getMetadataArgsStorage();
    const relations = storage.relations.filter((r) => r.target === Flow);
    const agentRelation = relations.find((r) => r.propertyName === 'executionTargetAgent');

    expect(agentRelation).toBeDefined();
    expect(agentRelation?.relationType).toBe('many-to-one');
    // `type` is a thunk (() => Agent) on ManyToOne — resolve it to confirm the target.
    const resolvedType = typeof agentRelation?.type === 'function' ? (agentRelation.type as () => unknown)() : agentRelation?.type;
    expect(resolvedType).toBe(Agent);

    const joinColumns = storage.joinColumns.filter((j) => j.target === Flow && j.propertyName === 'executionTargetAgent');
    expect(joinColumns.length).toBeGreaterThan(0);
    expect(joinColumns[0]?.name).toBe('executionTargetAgentId');
  });
});
