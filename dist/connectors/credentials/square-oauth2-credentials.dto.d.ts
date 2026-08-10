/**
 * Square OAuth2 authorization-code credential (payments / commerce).
 *
 * Users grant access via the browser OAuth flow. Square's token response
 * already carries `merchant_id`, so the only extra discovery call svc makes is
 * `GET /v2/locations` — used to record the seller's primary location, which
 * becomes the default `location_id` for components that need one and gives the
 * connection a human-readable name.
 *
 * Key facts:
 *   - Authorize URL: `{apiBase}/oauth2/authorize`
 *   - Token URL:     `{apiBase}/oauth2/token`
 *   - `apiBase` is `https://connect.squareup.com` (production) or
 *     `https://connect.squareupsandbox.com` (sandbox), chosen from a CLOSED
 *     two-entry map by `environment` — never string-interpolated, so there is
 *     no SSRF surface.
 *   - Access tokens expire after **30 days**.
 *   - Refresh tokens from the authorization-code flow are multi-use and do not
 *     expire until revoked. (The PKCE flow's single-use, 90-day refresh tokens
 *     are a different shape and are not what this connector uses — it is a
 *     confidential server-side client.)
 *   - Every API request carries `Square-Version` pinning the dated API version
 *     the components were written against.
 *
 * Field storage split:
 *   - Vault (secret):                `{ accessToken, refreshToken, accessTokenExpiresAt? }`
 *   - instance.metadata (non-secret): `{ merchantId, environment, locationId?, merchantName? }`
 *
 * `clientId` (Application ID) / `clientSecret` are platform-level env vars
 * (`SQUARE_CLIENT_ID`, `SQUARE_CLIENT_SECRET`) — the OAuth app is shared across
 * all KineticFlux organizations, so they are NOT per-instance credentials and
 * are absent here.
 *
 * Resolved envelope (runner-side — note the refresh token is NOT forwarded):
 * `{ authType: 'SQUARE_OAUTH2', creds: { merchantId, environment, accessToken, locationId? } }`.
 *
 * Docs: https://developer.squareup.com/docs/oauth-api/overview
 */
export declare class SquareOAuth2CredentialsDTO {
    merchantId: string;
    environment: 'production' | 'sandbox';
    locationId?: string;
    accessToken: string;
    refreshToken: string;
}
