/**
 * Credentials for a Linear ConnectorInstance (authType=LINEAR_API_KEY).
 *
 * Personal API keys are generated in Linear Settings → API → Personal API keys.
 * The key starts with `lin_api_` and is stored entirely in Vault. Authenticated
 * via Bearer token against `https://api.linear.app/graphql`.
 */
export declare class LinearApiKeyCredentialsDTO {
    apiKey: string;
}
