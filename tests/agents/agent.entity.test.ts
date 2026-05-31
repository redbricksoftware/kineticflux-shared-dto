/**
 * Tests for Agent entity @BeforeInsert hook (uuid v7 guarantee).
 * Audit ref: 2026-05-29-shared-dto.md HIGH-2
 */
import 'reflect-metadata';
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
