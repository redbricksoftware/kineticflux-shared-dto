import type { ConnectorApiCallWireDTO } from '../../src/runs/connectorApiCallWire.dto.js';

describe('ConnectorApiCallWireDTO', () => {
  it('round-trips a fully-populated wire event', () => {
    const wire: ConnectorApiCallWireDTO = {
      connectorSlug: 'slack',
      method: 'POST',
      endpoint: '/conversations.list',
      statusCode: 200,
      occurredAt: '2026-05-24T12:00:00.000Z',
      vertexId: 'v-1',
      callSeq: 0,
    };
    const json = JSON.parse(JSON.stringify(wire));
    expect(json.connectorSlug).toBe('slack');
    expect(json.callSeq).toBe(0);
    expect(json.vertexId).toBe('v-1');
  });
});
