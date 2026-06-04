import { IsOptional, IsString, Length } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Credentials for a Google service account ConnectorInstance
 * (authType=GOOGLE_SERVICE_ACCOUNT).
 *
 * serviceAccountJson contains the full key JSON downloaded from the Google
 * Cloud Console (Service Accounts → Keys → Add Key → JSON). The private_key
 * inside it is the signing material; the runner resolves this into a
 * GoogleAuth client scoped to the required API surface.
 *
 * Resolved envelope:
 * `{ authType: 'GOOGLE_SERVICE_ACCOUNT', creds: { projectId, serviceAccountJson, location? } }`.
 *
 * `location` is the GCP region used by services that need an explicit region
 * endpoint (e.g., Vertex AI's `aiplatform.googleapis.com`). Optional because
 * GCS / Pub/Sub / BigQuery do not require it.
 */
export class GoogleServiceAccountCredentialsDTO {
  @ApiProperty({
    description: 'Google Cloud project ID (6-30 chars, lowercase letters, digits, hyphens).',
    example: 'my-project-123',
  })
  @IsString()
  @Length(6, 30)
  projectId!: string;

  @ApiProperty({
    description: 'Full service account key JSON as a string, downloaded from Google Cloud Console → IAM → Service Accounts → Keys.',
    example: '{"type":"service_account","project_id":"...","private_key_id":"...","private_key":"-----BEGIN RSA PRIVATE KEY-----\\n..."}',
  })
  @IsString()
  @Length(100, 65536)
  serviceAccountJson!: string;

  @ApiPropertyOptional({
    description: 'GCP region for region-scoped APIs (e.g., Vertex AI). Required for vertex-ai; unused by GCS / BigQuery / Pub/Sub.',
    example: 'us-central1',
  })
  @IsOptional()
  @IsString()
  @Length(2, 40)
  location?: string;
}
