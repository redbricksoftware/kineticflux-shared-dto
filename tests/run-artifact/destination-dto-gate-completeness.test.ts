/**
 * Roulette findings on src/run-artifact/dto/destination.dto.ts:
 *
 * F1 (med) — validateDestinationValue() claimed to be "the sole and sufficient structural
 *   gate" but only checked connectorInstanceId for S3/SFTP; it never enforced bucketKey
 *   (S3), expirySeconds bounds (S3), or remotePath (SFTP) the way the sub-DTOs declare.
 * F2 (med) — DestinationDTO (the @ValidateNested/@Type discriminator wrapper) had no
 *   Phase 1 gate at all; a future `@ValidateNested(DestinationDTO)` consumer would
 *   silently accept SFTP/LOCAL_FS.
 * F3 (low) — @IsDestination()'s defaultMessage() discarded the specific reason computed
 *   by validateDestinationValue(), always returning the constant 'destination is invalid'.
 * F5 (low) — the hand-rolled UUID regex accepted non-RFC-4122 version/variant nibbles that
 *   @IsUUID() (used elsewhere on the same sub-DTOs) rejects.
 */
import 'reflect-metadata';
import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateRunArtifactDTO } from '../../src/run-artifact/dto/create-run-artifact.dto.js';
import { DestinationDTO, validateDestinationShape } from '../../src/run-artifact/dto/destination.dto.js';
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

const validConnectorInstanceId = 'ffffffff-0000-4111-8222-333333333333'; // RFC-4122 v4-shaped

function destinationErrors(destination: unknown) {
  const dto = plainToInstance(CreateRunArtifactDTO, { ...validBase, destination });
  return validateSync(dto).filter((e) => e.property === 'destination');
}

// ---------------------------------------------------------------------------
// F1 — per-kind structural invariants must be enforced, not just connectorInstanceId
// ---------------------------------------------------------------------------

describe('F1 — validateDestinationValue enforces full per-kind invariants', () => {
  it('rejects S3 destination missing bucketKey', () => {
    const errors = destinationErrors({
      kind: 'S3',
      connectorInstanceId: validConnectorInstanceId,
    });
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints?.IsDestination).toMatch(/bucketKey/);
  });

  it('rejects S3 destination with empty-string bucketKey', () => {
    const errors = destinationErrors({
      kind: 'S3',
      connectorInstanceId: validConnectorInstanceId,
      bucketKey: '',
    });
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints?.IsDestination).toMatch(/bucketKey/);
  });

  it('rejects S3 destination with out-of-range expirySeconds (too high)', () => {
    const errors = destinationErrors({
      kind: 'S3',
      connectorInstanceId: validConnectorInstanceId,
      bucketKey: 'exports/output.csv',
      expirySeconds: 2592001,
    });
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints?.IsDestination).toMatch(/expirySeconds/);
  });

  it('rejects S3 destination with out-of-range expirySeconds (zero)', () => {
    const errors = destinationErrors({
      kind: 'S3',
      connectorInstanceId: validConnectorInstanceId,
      bucketKey: 'exports/output.csv',
      expirySeconds: 0,
    });
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints?.IsDestination).toMatch(/expirySeconds/);
  });

  it('rejects S3 destination with non-integer expirySeconds', () => {
    const errors = destinationErrors({
      kind: 'S3',
      connectorInstanceId: validConnectorInstanceId,
      bucketKey: 'exports/output.csv',
      expirySeconds: 12.5,
    });
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints?.IsDestination).toMatch(/expirySeconds/);
  });

  it('accepts a fully valid S3 destination with expirySeconds in range', () => {
    const errors = destinationErrors({
      kind: 'S3',
      connectorInstanceId: validConnectorInstanceId,
      bucketKey: 'exports/output.csv',
      expirySeconds: 3600,
    });
    expect(errors).toHaveLength(0);
  });

  it('accepts a valid S3 destination without expirySeconds (optional)', () => {
    const errors = destinationErrors({
      kind: 'S3',
      connectorInstanceId: validConnectorInstanceId,
      bucketKey: 'exports/output.csv',
    });
    expect(errors).toHaveLength(0);
  });

  // SFTP is Phase-1-gated so it can never reach the shape check through the public
  // @IsDestination()/CreateRunArtifactDTO surface — exercise validateDestinationShape()
  // directly (exported for this reason) to prove the SFTP invariant is real and correct,
  // ready for Phase 2 (see PHASE_1_UNSUPPORTED_KINDS in destination.dto.ts).
  it('validateDestinationShape rejects SFTP destination missing remotePath', () => {
    const result = validateDestinationShape(
      { kind: 'SFTP', connectorInstanceId: validConnectorInstanceId },
      DestinationKindENUM.SFTP,
    );
    expect(result).not.toBe(true);
    expect(result).toMatch(/remotePath/);
  });

  it('validateDestinationShape accepts a structurally valid SFTP destination', () => {
    const result = validateDestinationShape(
      { kind: 'SFTP', connectorInstanceId: validConnectorInstanceId, remotePath: '/inbox/out.csv' },
      DestinationKindENUM.SFTP,
    );
    expect(result).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// F2 — DestinationDTO must not be a phase-gate bypass
// ---------------------------------------------------------------------------

describe('F2 — DestinationDTO enforces the Phase 1 gate independently of @IsDestination()', () => {
  it('rejects a phase-gated SFTP kind when validated through DestinationDTO directly', () => {
    const dto = plainToInstance(DestinationDTO, {
      destination: { kind: 'SFTP', connectorInstanceId: validConnectorInstanceId, remotePath: '/x' },
    });
    const errors = validateSync(dto);
    // Must surface at least one error referencing the phase gate, whether nested
    // under `destination` or on a child error.
    const flat = JSON.stringify(errors);
    expect(flat).toMatch(/Phase 1/);
  });

  it('rejects a phase-gated LOCAL_FS kind when validated through DestinationDTO directly', () => {
    const dto = plainToInstance(DestinationDTO, {
      destination: { kind: 'LOCAL_FS', path: '/var/exports/out.csv' },
    });
    const errors = validateSync(dto);
    const flat = JSON.stringify(errors);
    expect(flat).toMatch(/Phase 1/);
  });

  it('accepts a well-formed S3 kind through DestinationDTO', () => {
    const dto = plainToInstance(DestinationDTO, {
      destination: {
        kind: 'S3',
        connectorInstanceId: validConnectorInstanceId,
        bucketKey: 'exports/output.csv',
      },
    });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });
});

// ---------------------------------------------------------------------------
// F3 — specific validation reasons must propagate, not the generic constant
// ---------------------------------------------------------------------------

describe('F3 — @IsDestination() surfaces the specific reason', () => {
  it('propagates a reason mentioning bucketKey when bucketKey is missing', () => {
    const errors = destinationErrors({ kind: 'S3', connectorInstanceId: validConnectorInstanceId });
    expect(errors[0].constraints?.IsDestination).toBeDefined();
    expect(errors[0].constraints?.IsDestination).not.toBe('destination is invalid');
    expect(errors[0].constraints?.IsDestination).toMatch(/bucketKey/);
  });

  it('propagates a reason mentioning Phase 1 when kind is SFTP', () => {
    const errors = destinationErrors({
      kind: 'SFTP',
      connectorInstanceId: validConnectorInstanceId,
      remotePath: '/x',
    });
    expect(errors[0].constraints?.IsDestination).toMatch(/Phase 1/);
  });

  it('propagates a reason mentioning connectorInstanceId when it is malformed', () => {
    const errors = destinationErrors({
      kind: 'S3',
      connectorInstanceId: 'not-a-uuid',
      bucketKey: 'exports/output.csv',
    });
    expect(errors[0].constraints?.IsDestination).toMatch(/connectorInstanceId/);
  });
});

// ---------------------------------------------------------------------------
// F5 — connectorInstanceId UUID check must match @IsUUID() (RFC-4122), not a loose regex
// ---------------------------------------------------------------------------

describe('F5 — connectorInstanceId UUID validation matches @IsUUID() semantics', () => {
  it('rejects a shape-valid but non-RFC-4122 UUID (bad version nibble)', () => {
    // Version nibble (13th hex digit) is '0' here — not a valid UUID version (1-8).
    // The old hand-rolled regex `[0-9a-f]{4}-[0-9a-f]{12}` accepted this; @IsUUID() does not.
    const badVersionUuid = 'ffffffff-0000-0111-8222-333333333333';
    const errors = destinationErrors({
      kind: 'S3',
      connectorInstanceId: badVersionUuid,
      bucketKey: 'exports/output.csv',
    });
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints?.IsDestination).toMatch(/connectorInstanceId/);
  });

  it('rejects a shape-valid but non-RFC-4122 UUID (bad variant nibble)', () => {
    // Variant nibble (17th hex digit) must be 8/9/a/b for RFC-4122; 'c' is invalid.
    const badVariantUuid = 'ffffffff-0000-4111-c222-333333333333';
    const errors = destinationErrors({
      kind: 'S3',
      connectorInstanceId: badVariantUuid,
      bucketKey: 'exports/output.csv',
    });
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints?.IsDestination).toMatch(/connectorInstanceId/);
  });

  it('accepts a real RFC-4122 v4 UUID', () => {
    const errors = destinationErrors({
      kind: 'S3',
      connectorInstanceId: validConnectorInstanceId,
      bucketKey: 'exports/output.csv',
    });
    expect(errors).toHaveLength(0);
  });
});
