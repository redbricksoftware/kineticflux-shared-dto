import { FlowRowDTO } from '../../src/runs/flow.entity';

describe('FlowRowDTO', () => {
  it('exposes the slim row shape and excludes data jsonb', () => {
    const row: FlowRowDTO = {
      flowId: 'a',
      organizationId: 'b',
      name: 'My Flow',
      description: null,
      isActive: true,
      basedOnTemplateId: null,
      createdBy: 'user-1',
      createdAt: new Date(),
      updatedBy: 'user-1',
      updatedAt: new Date(),
    };
    expect(row.flowId).toBe('a');
    expect((row as unknown as Record<string, unknown>).data).toBeUndefined();
  });
});
