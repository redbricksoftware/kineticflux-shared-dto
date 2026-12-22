import 'reflect-metadata';
import { getMetadataArgsStorage } from 'typeorm';
import { RunArtifact } from '../../src/run-artifact/run-artifact.entity.js';

describe('RunArtifact: columns of the retention sweep (svc-902-01)', () => {
  const column = (name: string) => getMetadataArgsStorage().columns.find((c) => c.target === RunArtifact && c.propertyName === name)?.options;

  it('declares both, and never loads them by default', () => {
    expect(column('sweepAttempts')).toMatchObject({ type: 'int', default: 0, select: false });
    expect(column('sweepRetryAt')).toMatchObject({ type: 'timestamptz', nullable: true, select: false });
  });
});
