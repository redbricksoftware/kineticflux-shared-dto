/**
 * L13 — CreateRunArtifactDTO.destination validation
 *
 * The `destination` field is gated by the custom `@IsDestination()` validator
 * (src/run-artifact/dto/destination.dto.ts) which is the sole and sufficient
 * structural gate. It validates:
 *   - presence and object shape
 *   - `kind` is a known DestinationKindENUM value
 *   - Phase 1 gate (rejects SFTP / LOCAL_FS as unsupported)
 *   - per-kind invariants: UUID for connectorInstanceId (S3/SFTP), path for LOCAL_FS
 *
 * A discriminated @ValidateNested + @Type approach would duplicate this logic and
 * create two code paths that could diverge. @IsDestination() is the canonical gate.
 *
 * These tests document that the existing gate fires on malformed input and passes
 * on well-formed input (fail-before-fix already passes because @IsDestination() was
 * already present — the tests serve as a regression guard).
 */
import 'reflect-metadata';
import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateRunArtifactDTO } from '../../src/run-artifact/dto/create-run-artifact.dto.js';
import { DestinationKindENUM } from '../../src/shared/enums/destination-kind.enum.js';

const validBase = {
  flowRunId: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
  vertexId: 'vertex-record-artifact-1',
  destinationKind: DestinationKindENUM.S3,
  destinationRef: { bucket: 'acme-kf', region: 'us-east-1' },
  filename: 'output.csv',
  mimeType: 'text/csv',
  sizeBytes: 1024,
  checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
};

const validS3Destination = {
  kind: 'S3',
  // RFC-4122 v4-shaped (version nibble '4', variant nibble '8') — the pre-tightening
  // fixture ('ffffffff-0000-1111-2222-...') had a non-RFC variant nibble ('2') that the
  // loose hand-rolled regex accepted but @IsUUID()/isUUID() correctly reject (F5).
  connectorInstanceId: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
  bucketKey: 'exports/run-1/output.csv',
};

describe('CreateRunArtifactDTO.destination — @IsDestination() gate', () => {
  it('accepts a well-formed S3 destination', () => {
    const dto = plainToInstance(CreateRunArtifactDTO, {
      ...validBase,
      destination: validS3Destination,
    });
    const errors = validateSync(dto).filter((e) => e.property === 'destination');
    expect(errors).toHaveLength(0);
  });

  it('rejects a missing destination', () => {
    const dto = plainToInstance(CreateRunArtifactDTO, { ...validBase });
    const errors = validateSync(dto).filter((e) => e.property === 'destination');
    expect(errors.length).toBeGreaterThan(0);
  });

  it('rejects destination without a kind', () => {
    const dto = plainToInstance(CreateRunArtifactDTO, {
      ...validBase,
      destination: { connectorInstanceId: 'ffffffff-0000-1111-2222-333333333333' },
    });
    const errors = validateSync(dto).filter((e) => e.property === 'destination');
    expect(errors.length).toBeGreaterThan(0);
  });

  it('rejects destination with an unknown kind', () => {
    const dto = plainToInstance(CreateRunArtifactDTO, {
      ...validBase,
      destination: { kind: 'UNKNOWN_KIND', connectorInstanceId: 'ffffffff-0000-1111-2222-333333333333' },
    });
    const errors = validateSync(dto).filter((e) => e.property === 'destination');
    expect(errors.length).toBeGreaterThan(0);
  });

  it('rejects S3 destination with missing connectorInstanceId', () => {
    const dto = plainToInstance(CreateRunArtifactDTO, {
      ...validBase,
      destination: { kind: 'S3', bucketKey: 'exports/run-1/output.csv' },
    });
    const errors = validateSync(dto).filter((e) => e.property === 'destination');
    expect(errors.length).toBeGreaterThan(0);
  });

  it('rejects S3 destination with malformed connectorInstanceId', () => {
    const dto = plainToInstance(CreateRunArtifactDTO, {
      ...validBase,
      destination: { kind: 'S3', connectorInstanceId: 'not-a-uuid', bucketKey: 'exports/run-1/output.csv' },
    });
    const errors = validateSync(dto).filter((e) => e.property === 'destination');
    expect(errors.length).toBeGreaterThan(0);
  });

  it('rejects a plain non-object destination', () => {
    const dto = plainToInstance(CreateRunArtifactDTO, {
      ...validBase,
      destination: 'S3',
    });
    const errors = validateSync(dto).filter((e) => e.property === 'destination');
    expect(errors.length).toBeGreaterThan(0);
  });
});
