import { getMetadataArgsStorage } from 'typeorm';
import { FlowRun } from '../../src/runs/flowRun.entity.js';

it('FlowRun has nullable chat columns', () => {
  const cols = getMetadataArgsStorage().columns
    .filter((c) => c.target === FlowRun)
    .map((c) => c.propertyName);
  expect(cols).toEqual(expect.arrayContaining(['sessionId', 'conversationId', 'principalId']));
});
