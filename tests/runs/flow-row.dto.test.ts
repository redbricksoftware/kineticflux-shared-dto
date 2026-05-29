import { FlowRowDTO } from '../../src/runs/flow.entity.js';

describe('FlowRowDTO', () => {
  it('exposes the slim row shape and excludes data jsonb', () => {
    const row: FlowRowDTO = {
      flowId: 'a',
      organizationId: 'b',
      name: 'My Flow',
      description: null,
      icon: null,
      gradient: null,
      isActive: true,
      basedOnTemplateId: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      componentIds: [],
      flowFailureContact: null,
    };
    expect(row.flowId).toBe('a');
    expect('data' in row).toBe(false);
  });
});
