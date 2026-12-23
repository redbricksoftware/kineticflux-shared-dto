import { holdsWrittenCredential, isCredentialName } from '../../src/templates/writtenCredential.js';

const CREDENTIALS =
  'apiKey x-api-key accessKeyId secretAccessKey accountKey authToken access_token verifyToken token token2 password clientSecret Authorization apikey userApikey botToken idToken refreshToken APIKey privateKey oauth2Token bearer credentials signingKey';
const OTHERS =
  'key issueKey projectKey objectKey partitionKey sortKey keywords monkey pageToken nextToken next_page_token continuationToken syncToken tokenCount maxTokens tokenLimit idempotencyKey tokenType cursor text subject apikeyboard';

// The same names are in the tests of web (scanFields) and svc (config-secrets).
describe('a credential that is written into a plain input', () => {
  it.each(CREDENTIALS.split(' '))('%s names a credential', (name) => expect(isCredentialName(name)).toBe(true));
  it.each(OTHERS.split(' '))('%s names something else', (name) => expect(isCredentialName(name)).toBe(false));

  it.each(['hunter2', 'Bearer abc', 12345, 'x{{node.a}}', 'KF_VAR_a and more'])('holds one: %p', (value) => expect(holdsWrittenCredential('verifyToken', value)).toBe(true));
  it.each(['', '  ', '{{node.a}}', 'Bearer {{node.a}}', 'Bearer', 'KF_VAR_pat_1a2b', null, undefined, true, { variableName: 'KF_VAR_a' }])('holds none: %p', (value) =>
    expect(holdsWrittenCredential('verifyToken', value)).toBe(false),
  );
  it('looks at the name first', () => expect(holdsWrittenCredential('pageToken', 'hunter2')).toBe(false));
});
