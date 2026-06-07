import 'reflect-metadata';
import { getMetadataArgsStorage } from 'typeorm';
import { FlowVersion } from '../../src/runs/flowVersion.entity.js';

it('FlowVersion has an `interface` jsonb column mapped to flowInterface', () => {
  const cols = getMetadataArgsStorage().columns.filter((c) => c.target === FlowVersion);
  const iface = cols.find((c) => c.propertyName === 'flowInterface');
  expect(iface).toBeDefined();
  expect(iface?.options.name).toBe('interface');
  expect(iface?.options.type).toBe('jsonb');
});
