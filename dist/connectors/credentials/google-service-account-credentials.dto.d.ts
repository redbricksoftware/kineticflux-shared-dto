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
 * `{ authType: 'GOOGLE_SERVICE_ACCOUNT', creds: { projectId, serviceAccountJson } }`.
 */
export declare class GoogleServiceAccountCredentialsDTO {
    projectId: string;
    serviceAccountJson: string;
}
