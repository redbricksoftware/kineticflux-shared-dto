/**
 * Tests for Agent entity @BeforeInsert hook (uuid v7 guarantee).
 * Audit ref: 2026-05-29-shared-dto.md HIGH-2
 */
import 'reflect-metadata';
import { instanceToPlain } from 'class-transformer';
import { Agent } from '../../src/agents/agent.entity.js';

describe('Agent entity @BeforeInsert', () => {
  it('assigns a UUID v7 when agentId is not pre-set', () => {
    const agent = new Agent();
    // Call the hook directly (mirrors FlowRun test approach)
    agent.ensureAgentId();

    expect(agent.agentId).toBeTruthy();
    // UUID v7 format: xxxxxxxx-xxxx-7xxx-xxxx-xxxxxxxxxxxx
    // The 13th character (index 14 in the full string including dashes) is '7'
    expect(agent.agentId[14]).toBe('7');
  });

  it('does NOT overwrite a pre-assigned agentId', () => {
    const agent = new Agent();
    const preassigned = '01900000-0000-7000-8000-000000000001';
    agent.agentId = preassigned;
    agent.ensureAgentId();
    expect(agent.agentId).toBe(preassigned);
  });
});

describe('Agent entity serialization excludes token fields (shared-dto-19)', () => {
  it('omits tokenLookupKey, registrationTokenHash and sessionTokenHash from instanceToPlain', () => {
    const agent = new Agent();
    agent.agentId = '01900000-0000-7000-8000-000000000002';
    agent.organizationId = '01900000-0000-7000-8000-0000000000aa';
    agent.name = 'CI Agent';
    agent.tokenLookupKey = 'lookup-prefix-abc';
    agent.registrationTokenHash = 'reg-hash';
    agent.sessionTokenHash = 'sess-hash';

    const plain = instanceToPlain(agent);

    expect(plain).not.toHaveProperty('tokenLookupKey');
    expect(plain).not.toHaveProperty('registrationTokenHash');
    expect(plain).not.toHaveProperty('sessionTokenHash');
    // sanity: non-sensitive fields survive
    expect(plain).toHaveProperty('name', 'CI Agent');
  });
});
