import { getMetadataArgsStorage } from 'typeorm';
import { ConnectorInstanceUsage, Trigger, TriggerDisabledReasonENUM } from '../../src/index.js';

const args = getMetadataArgsStorage();

describe('Trigger.disabledReason', () => {
  it('is empty unless the product switched the trigger off, so that only then the product may switch it on', () => {
    const column = args.columns.find((c) => c.target === Trigger && c.propertyName === 'disabledReason');
    expect(column?.options).toMatchObject({ type: 'enum', enum: TriggerDisabledReasonENUM, enumName: 'trigger_disabled_reason_enum', nullable: true });
    expect(Object.values(TriggerDisabledReasonENUM)).toEqual(['VERTEX_REMOVED', 'FLOW_DELETED']);
  });
});

describe('ConnectorInstanceUsage', () => {
  it('allows one step to use several connections, as an LLM step or a RAG step does', () => {
    const unique = args.uniques.filter((u) => u.target === ConnectorInstanceUsage);
    expect(unique.map((u) => u.columns)).toEqual([['flowVersionId', 'vertexId', 'connectorInstanceId']]);
  });
});
