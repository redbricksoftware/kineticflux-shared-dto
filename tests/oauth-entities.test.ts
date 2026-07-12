import { OAuthClient } from '../src/oauth/oauthClient.entity.js';
import { OAuthPendingAuthorization } from '../src/oauth/oauthPendingAuthorization.entity.js';
import { OAuthAuthorizationCode } from '../src/oauth/oauthAuthorizationCode.entity.js';
import { OAuthRefreshToken } from '../src/oauth/oauthRefreshToken.entity.js';
import { OAuthConsentGrant } from '../src/oauth/oauthConsentGrant.entity.js';
import { OAuthClientKindENUM } from '../src/shared/enums/oauthClient.enum.js';

describe('OAuth 2.1 entities', () => {
  it('OAuthClient constructs with kind enum', () => {
    const c = new OAuthClient();
    c.kind = OAuthClientKindENUM.DYNAMIC;
    expect(c.kind).toBe('DYNAMIC');
  });

  it('OAuthPendingAuthorization constructs with ticketSha256', () => {
    const p = new OAuthPendingAuthorization();
    p.ticketSha256 = 'a'.repeat(64);
    expect(p.ticketSha256).toBe('a'.repeat(64));
  });

  it('OAuthAuthorizationCode constructs with codeSha256', () => {
    const a = new OAuthAuthorizationCode();
    a.codeSha256 = 'b'.repeat(64);
    expect(a.codeSha256).toBe('b'.repeat(64));
  });

  it('OAuthRefreshToken constructs with tokenSha256', () => {
    const r = new OAuthRefreshToken();
    r.tokenSha256 = 'c'.repeat(64);
    expect(r.tokenSha256).toBe('c'.repeat(64));
  });

  it('OAuthConsentGrant constructs with grantedAt', () => {
    const g = new OAuthConsentGrant();
    const now = new Date();
    g.grantedAt = now;
    expect(g.grantedAt).toBe(now);
  });

  it('OAuthClientKindENUM has DYNAMIC and CONFIDENTIAL', () => {
    expect(OAuthClientKindENUM.DYNAMIC).toBe('DYNAMIC');
    expect(OAuthClientKindENUM.CONFIDENTIAL).toBe('CONFIDENTIAL');
  });
});
