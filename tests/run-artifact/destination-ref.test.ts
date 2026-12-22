import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { CreateRunArtifactDTO } from '../../src/run-artifact/dto/create-run-artifact.dto.js';

// shared-dto-011-01: svc later sends a signed DELETE to the endpoint, bucket and
// key recorded here, and an on-prem agent controls the whole body.
const S3_REF = { bucketKey: 'exports/run-1/output.csv', bucket: 'acme-kf', region: 'us-east-1' };

function refErrors(destinationRef: unknown, over: Record<string, unknown> = {}, destinationOver: Record<string, unknown> = {}): string[] {
  const dto = plainToInstance(CreateRunArtifactDTO, {
    flowRunId: 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee',
    vertexId: 'vertex-1',
    destinationKind: 'S3',
    destinationRef,
    destination: { kind: 'S3', connectorInstanceId: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f', bucketKey: 'exports/${flowRunId}/output.csv', ...destinationOver },
    filename: 'output.csv',
    mimeType: 'text/csv',
    sizeBytes: 1,
    checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    ...over,
  });
  return validateSync(dto, { whitelist: true, forbidNonWhitelisted: true })
    .filter((e) => e.property === 'destinationRef')
    .flatMap((e) => Object.values(e.constraints ?? {}));
}

describe('CreateRunArtifactDTO.destinationRef', () => {
  it('accepts exactly what the runner records for S3', () => {
    expect(refErrors(S3_REF)).toEqual([]);
    expect(refErrors({ ...S3_REF, endpoint: 'https://minio.example.com:9000' })).toEqual([]);
    expect(refErrors({ ...S3_REF, expirySeconds: 3600 }, {}, { expirySeconds: 3600 })).toEqual([]);
  });

  it.each(['http://internal-host:9200', 'http://minio.example.com', 'https://169.254.169.254', 'https://10.0.0.5', 'https://localhost:9000', 'https://user:pw@minio.example.com', 'internal', '', 7, null])('rejects endpoint %j', (endpoint) => {
    expect(refErrors({ ...S3_REF, endpoint })).toEqual([expect.stringMatching(/endpoint/)]);
  });

  it.each([
    ['region', 'evil.example.com#'],
    ['region', undefined],
    ['bucket', '../_cluster'],
    ['bucket', 'a/b'],
    ['bucket', undefined],
    ['bucketKey', ''],
    ['bucketKey', 'k'.repeat(1025)],
    ['bucketKey', undefined],
  ])('rejects %s = %j', (key, value) => {
    expect(refErrors({ ...S3_REF, [key]: value })).toEqual([expect.stringMatching(new RegExp(key))]);
  });

  it('rejects unknown keys', () => {
    expect(refErrors({ ...S3_REF, forcePathStyle: true })).toEqual([expect.stringMatching(/forcePathStyle/)]);
  });

  it('does not let the ref carry an expiry other than the validated destination.expirySeconds', () => {
    expect(refErrors({ ...S3_REF, expirySeconds: 999_999_999 })).toEqual([expect.stringMatching(/expirySeconds/)]);
    expect(refErrors({ ...S3_REF, expirySeconds: 999_999_999 }, {}, { expirySeconds: 3600 })).toEqual([expect.stringMatching(/expirySeconds/)]);
  });

  it('checks SFTP and LOCAL_FS refs by their own keys', () => {
    expect(refErrors({ remotePath: '/in/a.csv', host: 'sftp.example.com', port: 22 }, { destinationKind: 'SFTP' })).toEqual([]);
    expect(refErrors({ localPath: '/var/a.csv', runnerId: 'r1', hostname: 'h' }, { destinationKind: 'LOCAL_FS' })).toEqual([]);
    expect(refErrors(S3_REF, { destinationKind: 'SFTP' }).length).toBeGreaterThan(0);
    expect(refErrors({ localPath: '/x', endpoint: 'http://internal' }, { destinationKind: 'LOCAL_FS' }).length).toBeGreaterThan(0);
  });

  it.each([undefined, null, 'x', []])('rejects a non-object ref %j', (ref) => {
    expect(refErrors(ref).length).toBeGreaterThan(0);
  });
});
