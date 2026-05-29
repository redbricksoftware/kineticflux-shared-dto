import {
  ConnectorInstanceUsageDTO,
  ConnectorInstanceUsageFlowDTO,
} from '../../src/connectors/index.js';

describe('ConnectorInstanceUsageFlowDTO', () => {
  it('is shape-compatible with a single flow usage entry', () => {
    const flow: ConnectorInstanceUsageFlowDTO = {
      flowId: '11111111-2222-3333-4444-555555555555',
      flowName: 'Daily report exports',
      vertexNames: ['Compress and upload', 'Generate signed URL'],
    };
    expect(flow.vertexNames).toHaveLength(2);
  });
});

describe('ConnectorInstanceUsageDTO', () => {
  it('is shape-compatible with an instance referenced by zero flows', () => {
    const usage: ConnectorInstanceUsageDTO = {
      connectorInstanceId: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
      flowCount: 0,
      flows: [],
    };
    expect(usage.flowCount).toBe(0);
    expect(usage.flows).toEqual([]);
  });

  it('is shape-compatible with an instance referenced by multiple flows', () => {
    const usage: ConnectorInstanceUsageDTO = {
      connectorInstanceId: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
      flowCount: 2,
      flows: [
        {
          flowId: '11111111-2222-3333-4444-555555555555',
          flowName: 'Daily report exports',
          vertexNames: ['Compress and upload'],
        },
        {
          flowId: '22222222-3333-4444-5555-666666666666',
          flowName: 'Customer onboarding',
          vertexNames: ['Archive contract PDF'],
        },
      ],
    };
    expect(usage.flowCount).toBe(2);
    expect(usage.flows.map((f) => f.flowName)).toEqual([
      'Daily report exports',
      'Customer onboarding',
    ]);
  });
});
