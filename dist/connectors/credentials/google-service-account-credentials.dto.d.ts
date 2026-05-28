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
export declare class GoogleServiceAccountCredentialsDTO {
    projectId: string;
    serviceAccountJson: string;
    location?: string;
}
