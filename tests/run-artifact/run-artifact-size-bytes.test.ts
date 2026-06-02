import 'reflect-metadata';
import { validateSync } from 'class-validator';
import { plainToInstance, instanceToPlain } from 'class-transformer';
import { CreateRunArtifactDTO } from '../../src/run-artifact/dto/create-run-artifact.dto.js';
import { RunArtifactResponseDTO } from '../../src/run-artifact/dto/run-artifact.response.dto.js';
import { DestinationKindENUM } from '../../src/shared/enums/destination-kind.enum.js';

/** Minimal valid payload for CreateRunArtifactDTO (all required fields). */
const validCreate = {
  flowRunId: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
  vertexId: 'vertex-record-artifact-1',
  destinationKind: DestinationKindENUM.S3,
  destinationRef: { bucket: 'acme-kf', region: 'us-east-1' },
  destination: {
    kind: 'S3',
    connectorInstanceId: 'ffffffff-0000-1111-2222-333333333333',
    bucketKey: 'exports/run-1/output.csv',
  },
  filename: 'output.csv',
  mimeType: 'text/csv',
  checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
};

describe('CreateRunArtifactDTO — sizeBytes validation', () => {
  it('accepts a normal sizeBytes value', () => {
    const dto = plainToInstance(CreateRunArtifactDTO, { ...validCreate, sizeBytes: 204800 });
    const errors = validateSync(dto);
    expect(errors.filter((e) => e.property === 'sizeBytes')).toHaveLength(0);
  });

  it('accepts sizeBytes = 0 (empty artifact)', () => {
    const dto = plainToInstance(CreateRunArtifactDTO, { ...validCreate, sizeBytes: 0 });
    const errors = validateSync(dto);
    expect(errors.filter((e) => e.property === 'sizeBytes')).toHaveLength(0);
  });

  it('accepts sizeBytes = Number.MAX_SAFE_INTEGER (boundary)', () => {
    const dto = plainToInstance(CreateRunArtifactDTO, {
      ...validCreate,
      sizeBytes: Number.MAX_SAFE_INTEGER,
    });
    const errors = validateSync(dto);
    expect(errors.filter((e) => e.property === 'sizeBytes')).toHaveLength(0);
  });

  it('rejects sizeBytes = Number.MAX_SAFE_INTEGER + 1 (over-precision)', () => {
    const dto = plainToInstance(CreateRunArtifactDTO, {
      ...validCreate,
      sizeBytes: Number.MAX_SAFE_INTEGER + 1,
    });
    const errors = validateSync(dto);
    const sizeBytesErrors = errors.filter((e) => e.property === 'sizeBytes');
    expect(sizeBytesErrors.length).toBeGreaterThan(0);
  });

  it('rejects sizeBytes = -1 (@Min(0) guard)', () => {
    const dto = plainToInstance(CreateRunArtifactDTO, { ...validCreate, sizeBytes: -1 });
    const errors = validateSync(dto);
    const sizeBytesErrors = errors.filter((e) => e.property === 'sizeBytes');
    expect(sizeBytesErrors.length).toBeGreaterThan(0);
  });

  it('rejects non-integer sizeBytes', () => {
    const dto = plainToInstance(CreateRunArtifactDTO, { ...validCreate, sizeBytes: 1.5 });
    const errors = validateSync(dto);
    const sizeBytesErrors = errors.filter((e) => e.property === 'sizeBytes');
    expect(sizeBytesErrors.length).toBeGreaterThan(0);
  });
});

describe('RunArtifactResponseDTO — sizeBytes is a string', () => {
  it('preserves sizeBytes as a string when serialized via instanceToPlain', () => {
    const dto = plainToInstance(RunArtifactResponseDTO, {
      runArtifactId: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
      organizationId: '11111111-2222-3333-4444-555555555555',
      flowRunId: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10',
      vertexId: 'vertex-record-artifact-1',
      destinationKind: DestinationKindENUM.S3,
      destinationRef: { bucket: 'acme-kf' },
      filename: 'output.csv',
      mimeType: 'text/csv',
      sizeBytes: '10737418240',
      checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      createdAt: new Date('2026-05-08T13:24:00.000Z'),
      expiresAt: null,
      metadataJson: null,
      signedUrl: null,
    });

    const plain = instanceToPlain(dto);
    expect(typeof plain['sizeBytes']).toBe('string');
    expect(plain['sizeBytes']).toBe('10737418240');
  });

  it('the sizeBytes field type is string (TS-level)', () => {
    // This is a compile-time assertion: the assignment below must not produce a TS error.
    // If the type were `number`, the string assignment would fail tsc.
    const dto = new RunArtifactResponseDTO();
    const val: string = '10737418240';
    dto.sizeBytes = val;
    expect(dto.sizeBytes).toBe('10737418240');
  });
});
