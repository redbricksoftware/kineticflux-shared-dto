/**
 * Credentials for an Airtable ConnectorInstance (authType=AIRTABLE_OAUTH2).
 *
 * Produced by the OAuth2 + PKCE handshake in svc — never accepted directly
 * from the client. The DTO exists so the persistence + resolve paths can
 * validate the bytes the handshake stored.
 *
 * Both accessToken and refreshToken are stored encrypted via SecretRef.
 * Airtable rotates the refresh token on each use; the svc callback must store
 * the fresh pair after every refresh.
 */
export declare class AirtableOAuth2CredentialsDTO {
    accessToken: string;
    refreshToken: string;
}
