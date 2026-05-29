var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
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
    projectId;
    serviceAccountJson;
    location;
}
__decorate([
    ApiProperty({
        description: 'Google Cloud project ID (6-30 chars, lowercase letters, digits, hyphens).',
        example: 'my-project-123',
    }),
    IsString(),
    Length(6, 30),
    __metadata("design:type", String)
], GoogleServiceAccountCredentialsDTO.prototype, "projectId", void 0);
__decorate([
    ApiProperty({
        description: 'Full service account key JSON as a string, downloaded from Google Cloud Console → IAM → Service Accounts → Keys.',
        example: '{"type":"service_account","project_id":"...","private_key_id":"...","private_key":"-----BEGIN RSA PRIVATE KEY-----\\n..."}',
    }),
    IsString(),
    Length(100, 65536),
    __metadata("design:type", String)
], GoogleServiceAccountCredentialsDTO.prototype, "serviceAccountJson", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'GCP region for region-scoped APIs (e.g., Vertex AI). Required for vertex-ai; unused by GCS / BigQuery / Pub/Sub.',
        example: 'us-central1',
    }),
    IsOptional(),
    IsString(),
    Length(2, 40),
    __metadata("design:type", String)
], GoogleServiceAccountCredentialsDTO.prototype, "location", void 0);
