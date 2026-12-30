import { VERTEX_SAMPLE_OUTPUTS_KEY, VertexSampleSourceENUM, type VertexOutputSampleDTO } from '../../src/components/component-sample.dto.js';
import { InputTypeENUM } from '../../src/shared/enums/inputType.enum.js';
import {
  LOCKED_INPUT_TYPES,
  RESERVED_NODE_DATA_KEYS,
  containsNestedSecret,
  isSensitiveNestedKey,
  isServerAuthoritativeStrip,
  scrubVertexSamplesForTemplate,
} from '../../src/templates/templateFieldClassification.js';

// Parity pin (WS-7 Task 2 follow-up): svc `templateFieldClassifier.ts` and web
// `scanFields.ts` hand-sync this exact set today. This test locks the CURRENT
// set so that if either duplicate (pre-migration) or a future single consumer
// drifts from what shared-dto exports, the drift is loud here first.
describe('LOCKED_INPUT_TYPES (RUN-SEC template field classification)', () => {
  it('contains exactly SECRET, SECRET_FILE, CONNECTOR_INSTANCE — no more, no fewer', () => {
    expect(LOCKED_INPUT_TYPES.size).toBe(3);
    expect(LOCKED_INPUT_TYPES.has(InputTypeENUM.SECRET)).toBe(true);
    expect(LOCKED_INPUT_TYPES.has(InputTypeENUM.SECRET_FILE)).toBe(true);
    expect(LOCKED_INPUT_TYPES.has(InputTypeENUM.CONNECTOR_INSTANCE)).toBe(true);
  });

  it('excludes every other InputTypeENUM member', () => {
    const nonLocked = Object.values(InputTypeENUM).filter(
      (t) => t !== InputTypeENUM.SECRET && t !== InputTypeENUM.SECRET_FILE && t !== InputTypeENUM.CONNECTOR_INSTANCE,
    );
    expect(nonLocked.length).toBeGreaterThan(0); // sanity: the enum has other members
    for (const t of nonLocked) {
      expect(LOCKED_INPUT_TYPES.has(t)).toBe(false);
    }
  });
});

describe('RESERVED_NODE_DATA_KEYS (RUN-SEC template field classification)', () => {
  it('contains exactly componentId, componentVersion, errorPolicy — no more, no fewer', () => {
    expect(RESERVED_NODE_DATA_KEYS.size).toBe(3);
    expect(RESERVED_NODE_DATA_KEYS.has('componentId')).toBe(true);
    expect(RESERVED_NODE_DATA_KEYS.has('componentVersion')).toBe(true);
    expect(RESERVED_NODE_DATA_KEYS.has('errorPolicy')).toBe(true);
  });

  it('does not flag an arbitrary component input name as reserved', () => {
    expect(RESERVED_NODE_DATA_KEYS.has('apiKey')).toBe(false);
    expect(RESERVED_NODE_DATA_KEYS.has('url')).toBe(false);
  });

  it('does NOT contain __sampleOutputs — reserved means "kept verbatim", the opposite of what that key needs', () => {
    // Guards the tempting one-line "fix" for SVC-SEC-171: under the blanker's
    // denylist model, membership here would make captured run data ship for sure.
    expect(RESERVED_NODE_DATA_KEYS.has(VERTEX_SAMPLE_OUTPUTS_KEY)).toBe(false);
  });
});

// ── SVC-SEC-171: captured-run sample data must not cross an org boundary ─────
describe('scrubVertexSamplesForTemplate', () => {
  const authored: VertexOutputSampleDTO = {
    label: 'Example new hire',
    data: { name: 'Jane Example', id: 1 },
    source: VertexSampleSourceENUM.USER_PASTED,
  };
  const captured: VertexOutputSampleDTO = {
    label: 'From last run',
    data: { ssn: '123-45-6789', salary: 195000 },
    source: VertexSampleSourceENUM.CAPTURED_RUN,
    capturedFromRunId: '018f4e2a-1b2c-7d3e-8f90-1a2b3c4d5e6f',
    capturedAt: '2026-07-20T10:00:00.000Z',
  };

  it('drops a CAPTURED_RUN sample and keeps the hand-authored one', () => {
    const r = scrubVertexSamplesForTemplate([authored, captured]);
    expect(r.retained).toEqual([authored]);
    expect(r.removedCount).toBe(1);
    expect(r.changed).toBe(true);
  });

  it('reports no change when every sample is hand-authored (the authoring aid survives)', () => {
    const r = scrubVertexSamplesForTemplate([authored, authored]);
    expect(r.retained).toHaveLength(2);
    expect(r.removedCount).toBe(0);
    expect(r.changed).toBe(false);
  });

  it('retains nothing when every sample was captured, so the caller drops the key', () => {
    const r = scrubVertexSamplesForTemplate([captured, captured]);
    expect(r.retained).toEqual([]);
    expect(r.changed).toBe(true);
  });

  it('fails closed on a USER_PASTED entry that still carries capture provenance', () => {
    const mislabelled = { ...captured, source: VertexSampleSourceENUM.USER_PASTED };
    expect(scrubVertexSamplesForTemplate([mislabelled]).retained).toEqual([]);
  });

  it('fails closed on entries with a missing, unknown, or non-object shape', () => {
    const r = scrubVertexSamplesForTemplate([{ label: 'x', data: {} }, { source: 'SOMETHING_NEW', data: {} }, 'not-an-object', null]);
    expect(r.retained).toEqual([]);
    expect(r.removedCount).toBe(4);
  });

  it('treats a non-array stored value as malformed and tells the caller to drop the key', () => {
    expect(scrubVertexSamplesForTemplate({ nope: true }).changed).toBe(true);
    expect(scrubVertexSamplesForTemplate(undefined).retained).toEqual([]);
  });

  it('does not mutate the input array or its entries', () => {
    const input = [authored, captured];
    const snapshot = JSON.parse(JSON.stringify(input)) as unknown;
    scrubVertexSamplesForTemplate(input);
    expect(input).toHaveLength(2);
    expect(JSON.parse(JSON.stringify(input))).toEqual(snapshot);
  });
});

describe('isServerAuthoritativeStrip', () => {
  it('strips locked, suspected, and captured-sample kinds; keeps OPTIONAL', () => {
    expect(isServerAuthoritativeStrip('SECRET_LOCKED')).toBe(true);
    expect(isServerAuthoritativeStrip('SECRET_SUSPECTED')).toBe(true);
    expect(isServerAuthoritativeStrip('CAPTURED_SAMPLE')).toBe(true);
    expect(isServerAuthoritativeStrip('OPTIONAL')).toBe(false);
  });
});

// ── SVC-SEC-172 / WEB-SEC-171: object/array-valued fields hide credentials ────
describe('isSensitiveNestedKey', () => {
  it('flags credential-naming keys across naming conventions', () => {
    for (const k of ['Authorization', 'apiKey', 'api_key', 'API_KEY', 'accessToken', 'clientSecret', 'x-api-key', 'password', 'refresh_token']) {
      expect(isSensitiveNestedKey(k)).toBe(true);
    }
  });

  it('exempts a bare structural `key` column so {key,value} table rows survive', () => {
    // The left column of every TABLE / header-editor / data-mapper row. Without
    // this carve-out essentially no table-valued field would survive publish.
    expect(isSensitiveNestedKey('key')).toBe(false);
    expect(isSensitiveNestedKey('keys')).toBe(false);
    expect(isSensitiveNestedKey('Key')).toBe(false);
  });

  it('does not over-match keys that merely contain a sensitive substring', () => {
    for (const k of ['monkey', 'keywords', 'donkey', 'apikeyboard', 'name', 'targetPath']) {
      expect(isSensitiveNestedKey(k)).toBe(false);
    }
  });
});

describe('containsNestedSecret', () => {
  // Stand-in for each consumer's own (already parity-tested) string predicate.
  const looksLikeSecretLeaf = (s: string) => /^Bearer\s+\S{8,}$/i.test(s) || /^sk-[A-Za-z0-9-]{20,}$/.test(s);

  it('finds a bearer token inside an http-request `headers` object (the reported leak)', () => {
    expect(containsNestedSecret({ Authorization: 'Bearer sk-abcdefghijklmnop' }, looksLikeSecretLeaf)).toBe(true);
  });

  it('finds a credential nested several levels down, and inside arrays', () => {
    expect(containsNestedSecret({ auth: { headers: [{ Authorization: 'Bearer sk-abcdefghijklmnop' }] } }, looksLikeSecretLeaf)).toBe(true);
    expect(containsNestedSecret([[{ nested: 'sk-abcdefghijklmnopqrstuv' }]], looksLikeSecretLeaf)).toBe(true);
  });

  it('catches a credential by KEY name even when the value is too short to look like one', () => {
    expect(containsNestedSecret({ apiKey: 'short' }, looksLikeSecretLeaf)).toBe(true);
  });

  it('keeps an ordinary table/data-mapper config clean', () => {
    expect(containsNestedSecret({ headers: { 'Content-Type': 'application/json' } }, looksLikeSecretLeaf)).toBe(false);
    expect(containsNestedSecret([{ key: 'Content-Type', value: 'application/json' }], looksLikeSecretLeaf)).toBe(false);
    expect(containsNestedSecret({ targetPath: 'employee.name', sourcePath: 'worker.legalName' }, looksLikeSecretLeaf)).toBe(false);
  });

  it('ignores a sensitive key whose value is empty or non-string (unset config, not a credential)', () => {
    expect(containsNestedSecret({ apiKey: '' }, looksLikeSecretLeaf)).toBe(false);
    expect(containsNestedSecret({ tokenLimit: 4096 }, looksLikeSecretLeaf)).toBe(false);
  });

  it('fails CLOSED past the depth cap so adversarial nesting cannot smuggle a credential', () => {
    let deep: unknown = 'leaf';
    for (let i = 0; i < 70; i++) deep = { n: deep };
    expect(containsNestedSecret(deep, looksLikeSecretLeaf)).toBe(true);
  });

  it('terminates on a cyclic object instead of overflowing the stack', () => {
    const cyclic: Record<string, unknown> = { name: 'ok' };
    cyclic.self = cyclic;
    expect(containsNestedSecret(cyclic, looksLikeSecretLeaf)).toBe(false);
  });
});

// shared-dto-017-01: credentials whose NAME is the only sign of what they are.
describe('containsNestedSecret — credential names in rows, arrays and other spellings', () => {
  const never = () => false;

  it.each([
    ['a key/value row', [{ key: 'password', value: 'hunter2-prod' }]],
    ['a name/value row', [{ name: 'Authorization', value: 'Basic dXNlcjpwYXNzd29yZA==' }]],
    ['a header/value row', [{ header: 'Authorization', value: 'Basic dXNlcjpwYXNzd29yZA==' }]],
    ['a headerName/value row', { headerName: 'X-Api-Key', value: 'prod-abc-1' }],
    ['a capitalised Key/Value row', [{ Key: 'password', Value: 'hunter2-prod' }]],
    ['[name, value] pairs', { headers: [['Accept', '*/*'], ['Authorization', 'Basic dXNlcjpwYXNzd29yZA==']] }],
    ['a [name, values] pair', [['Set-Cookie', ['sid=abc123', 'csrf=zzz']]]],
    ['a cookies object', { cookies: { sid: 'abc123' } }],
    ['a cookie jar', { cookies: [{ name: 'sid', value: 'abc123', secure: true }] }],
    ['a row with several values', [{ key: 'X-Api-Key', value: ['prod-abc-1'] }]],
    ['an array under a sensitive key', { apiKey: ['prod-abc-1'] }],
    ['a nested array under a sensitive key', { password: [['', 'hunter2']] }],
    ['Cookie', { Cookie: 'sid=abc123; csrf=zzz' }],
    ['Set-Cookie', { 'Set-Cookie': 'sid=abc123' }],
    ['passwd', { passwd: 'hunter2' }],
    ['dbPwd', { dbPwd: 'hunter2' }],
    ['passphrase', { passphrase: 'correct horse' }],
    ['tokens', { tokens: 'abc' }],
    ['apiKeys', { apiKeys: ['prod-abc-1'] }],
    ['api_keys', { api_keys: 'prod-abc-1' }],
    ['clientSecrets', { clientSecrets: ['s'] }],
  ])('finds %s', (_label, value) => {
    expect(containsNestedSecret(value, never)).toBe(true);
  });

  it.each([
    ['an ordinary row', [{ key: 'Content-Type', value: 'application/json' }]],
    ['a row whose value is empty', [{ key: 'password', value: '' }]],
    ['a row whose name is just "key"', [{ key: 'key', value: 'employeeId' }]],
    ['a sensitive name without a value', { name: 'password', type: 'string' }],
    ['data-mapper template tokens', { template: { tokens: [{ kind: 'literal', value: 'Hello ' }, { kind: 'fieldRef', path: '$.name' }] } }],
    ['a list of column names', { keys: ['id', 'email'], groupKeys: ['region'] }],
    ['a JSON schema that describes a password field', { properties: { password: { type: 'string' } }, required: ['password'] }],
    ['a numeric limit', { maxTokens: 4096, tokenLimits: [1, 2] }],
    ['an empty array', { tokens: [] }],
    ['an ordinary header row', [{ header: 'Accept', value: 'application/json' }]],
    ['a header row without a value', [{ header: 'Authorization', value: '' }]],
    ['ordinary pairs', [['Accept', '*/*'], ['X-Request-Id', '1']]],
    ['a pair without a value', [['Authorization', '']]],
    ['a list of two field names', { required: ['password', 'email'] }],
    ['a JSON schema that describes a cookies field', { properties: { cookies: { type: 'object' } } }],
    ['settings about cookies', { cookiePolicy: { mode: 'strict' }, cookies: { enabled: true } }],
  ])('keeps %s', (_label, value) => {
    expect(containsNestedSecret(value, never)).toBe(false);
  });
});

// A match deletes the whole field from the template, so a wrong match loses the
// author's configuration and a missed one leaks a credential. The names are taken
// from the runner's component manifests, their API headers and credential schemas.
describe('containsNestedSecret — which names and values are credentials', () => {
  const ref = '{{secrets.api}}';

  const CREDENTIALS: Array<[name: string, value: string]> = [
    // Names from the runner's credential schemas and API headers.
    ...['apiKey', 'api_key', 'Api-Key', 'X-Api-Key', 'X-Algolia-API-Key', 'X-Query-Key', 'accessKey', 'accessKeyId', 'secretAccessKey', 'accountKey', 'appKey', 'consumerKey', 'integrationKey', 'writeKey', 'privateKey', 'privateKeyPem', 'signing_key', 'encryptionKey', 'key1'].map((n): [string, string] => [n, 'prod-abc-1']),
    ...['token', 'accessToken', 'access_token', 'accesstoken', 'apiToken', 'authToken', 'botToken', 'userToken', 'refreshToken', 'serverToken', 'developerToken', 'verifyToken', 'projectToken', 'sessionToken', 'newToken', 'X-Auth-Token', 'X-Shopify-Access-Token', 'X-Postmark-Server-Token', 'pageAccessToken'].map((n): [string, string] => [n, 'prod-abc-1']),
    ...['password', 'appPassword', 'bindPassword', 'passwd', 'dbPwd', 'passphrase', 'secret', 'apiSecret', 'clientSecret', 'client_secret', 'consumerSecret', 'personalAccessTokenSecret', 'credential', 'bearer', 'Authorization', 'Proxy-Authorization'].map((n): [string, string] => [n, 'hunter2']),
    // Values that look harmless do not clear a credential name.
    ['password', '12345678'],
    ['password', 'correct horse battery'],
    ['password', 'true'],
    ['apiKey', '4096'],
    ['token', 'Tokens used'],
    ['Authorization', 'Basic dXNlcjpwYXNzd29yZA=='],
    ['tokens', 'abc'],
    ['accessTokens', 'prod-abc-1'],
    // An ordinary name with a value that is probably a credential after all.
    ['routing_key', 'R0123456789ABCDEFGHIJ0123456789A'],
    ['environmentKey', 'ser.abcDEFghiJKLmnoPQRstuV'], // Flagsmith, server side
    ['environmentKey', 'ABcdEFghIJklMNopQRstUV'], // Flagsmith, client side: no digit
    ['environmentKey', ' ser.a1B2c3D4e5F6g7H8i9J0kL '],
    ['projectKey', 'phc_a1B2c3D4e5F6g7H8i9J0kLmNoPqRsTuVwXyZ'], // PostHog
    ['projectKey', 'a1b2c3d4'], // short
    ['project_key', 'abcdefabcdefabcdefabcdefabcdefab'],
    ['environmentKey', 'a1B2c3D4e5/F6g7H8i9J0'],
    ['routing_key', 'ab+cd/ef=='],
    ['tokens', 'prod-abc-1, prod-abc-2'],
    ['tokens', 'abcdef ghijkl'],
    ['tokens', 'prod-abc-1\nprod-abc-2'],
    ['tokenUrl', 'https://user:hunter2@login.example.com/token'],
    ['tokenUrl', 'https://login.example.com/token?key=prod-abc-1'],
    // Text beside a variable, or inside it, is still a literal.
    ['password', `hunter2${ref}`],
    ['Authorization', `Basic dXNlcjpw ${ref}`],
    ['apiKey', "{{secrets.api | default('prod-abc-1')}}"],
    ['apiKey', '{{}}'],
    // Cookies.
    ['Cookie', 'theme=dark; sid=abc123'],
    ['Set-Cookie', 'sid=abc123; Path=/'],
    ['Cookie', 'abc123'],
  ];

  const ORDINARY: Array<[name: string, value: string]> = [
    // Identifiers called "key" in the manifests.
    ...['key', 'issueKey', 'projectKey', 'environmentKey', 'flagKey', 'contactKey', 'subscriberKey', 'externalKey', 'eventDefinitionKey', 'orderingKey', 'partitionKey', 'leftKey', 'rightKey', 'lastEvaluatedKey', 'routingKey', 'routing_key', 'objectKey', 'bucketKey', 'sort_key', 'primaryKey', 'foreign_key', 'messageKey', 'parentKey', 'dedup_key', 'cacheKey', 'groupKeys', 'maxKeys'].map((n): [string, string] => [n, 'orders.created']),
    // Ambiguous names with a value made of words, as in the manifests' own examples.
    ['projectKey', 'PROJ'],
    ['projectKey', 'default'],
    ['projectKey', 'my-project-2'],
    ['environmentKey', 'production'],
    ['environmentKey', 'preProduction'],
    ['routingKey', 'orders.*.eu.#'],
    ['routingKey', 'orders.{{trigger.region}}'],
    ['Idempotency-Key', 'order-1234'],
    ['X-DocuSign-Idempotency-Key', 'order-1234'],
    ['idempotency_key', '018f4e2a-1b2c-7d3e-8f90-1a2b3c4d5e6f'],
    ['keyConditionExpression', 'pk = :pk'],
    ['keyPhrases', 'refund'],
    ['sessionKeyStrategy', 'per-user'],
    ['hostKeyFingerprint', 'SHA256:abc'],
    // Token counts, and cursors for paging.
    ...['maxTokens', 'max_tokens', 'maxNewTokens', 'max_output_tokens', 'tokenCap', 'tokenLimit', 'tokensUsed', 'inputTokens', 'output_tokens', 'cacheReadTokens', 'cacheCreationTokens', 'estimatedPromptTokens', 'totalTokens', 'tokens'].map((n): [string, string] => [n, '4096']),
    ...['pageToken', 'nextPageToken', 'next_page_token', 'nextToken', 'continuationToken', 'nextContinuationToken', 'syncToken'].map((n): [string, string] => [n, 'CAUQAA']),
    ['tokens', 'Tokens used'],
    ['tokens', 'Total Tokens'],
    ['tokenUrl', 'https://login.example.com/oauth/token'],
    ['tokenType', 'Bearer'],
    // Nothing but a variable.
    ['Authorization', ref],
    ['Authorization', `Bearer ${ref}`],
    ['Authorization', `Basic ${ref}`],
    ['Authorization', 'Bearer {{http-request.response.accessToken}}'],
    ['apiKey', ` ${ref} `],
    ['password', '{{node-1.output.body.items[0].password}}'],
    ['password', "{{trigger.body.password | default('')}}"],
    ['Cookie', ref],
    // Cookies.
    ['Cookie', 'consent=yes; theme=dark'],
    ['Cookie', `sid=${ref}`],
    ['cookiePolicy', 'strict'],
  ];

  /** The places a name and its value can sit in a stored field. */
  const shapes = (name: string, value: string): Array<[string, unknown]> => [
    ['object', { headers: { [name]: value } }],
    ['object with a list', { [name]: [value] }],
    ['key/value row', [{ key: name, value }]],
    ['name/value row', [{ name, value }]],
    ['pair', [[name, value]]],
  ];
  // Stand-in for the string predicate of svc and web, which also sees every value.
  const leaf = (s: string) => /^Bearer\s+\S{8,}$/i.test(s) || /^[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}$/.test(s);

  it.each(CREDENTIALS)('finds %s = %s', (name, value) => {
    expect(shapes(name, value).filter(([, v]) => !containsNestedSecret(v, leaf)).map(([shape]) => shape)).toEqual([]);
  });

  it.each(ORDINARY)('keeps %s = %s', (name, value) => {
    expect(shapes(name, value).filter(([, v]) => containsNestedSecret(v, leaf)).map(([shape]) => shape)).toEqual([]);
  });

  it.each([
    [{ sid: 'abc123' }, true],
    [{ consent: 'yes', sid: 'abc123' }, true],
    [[{ name: 'sid', value: 'abc123' }], true],
    [['sid=abc123'], true],
    [{ consent: 'yes' }, false],
    [{ theme: 'dark', locale: 'en-US' }, false],
    [[{ name: 'consent', value: 'yes', path: '/', domain: 'example.com', sameSite: 'Lax' }], false],
    [{ sid: ref }, false],
  ])('cookies %j: credential %s', (cookies, expected) => {
    expect(containsNestedSecret({ cookies }, leaf)).toBe(expected);
  });

  it('still blanks a real credential under an ordinary name, or in braces', () => {
    const looksLikeSecretLeaf = (s: string) => /^sk-[A-Za-z0-9-]{20,}$/.test(s);
    expect(containsNestedSecret({ maxTokens: 'sk-abcdefghijklmnopqrstuv' }, looksLikeSecretLeaf)).toBe(true);
    expect(containsNestedSecret({ note: '{{sk-abcdefghijklmnopqrstuv}}' }, looksLikeSecretLeaf)).toBe(true);
  });
});

// This code runs synchronously on publish, serve and install, over text the author
// of a flow controls. Linear code needs up to about a second for each of these, and
// three on a slow CI machine; quadratic code needs minutes.
describe('hostile input takes linear time', () => {
  const SIZE = 1_000_000;
  const LIMIT_MS = 15_000;
  const fill = (unit: string): string => unit.repeat(Math.ceil(SIZE / unit.length));
  const never = () => false;

  const TEXTS: Array<[string, string]> = [
    ['spaces after a variable', `{{x}}${fill(' ')}!`],
    ['spaces before a variable', `!${fill(' ')}{{x}}`],
    ['a scheme and spaces', `Bearer${fill(' ')}{{x}}!`],
    ['spaces inside a variable', `{{${fill(' ')}}}`],
    ['colons', `{{x}}${fill(':')}!`],
    ['newlines and tabs', `{{x}}${fill('\n\t')}!`],
    ['opening braces', fill('{')],
    ['open variables', fill('{{a')],
    ['closing braces', `{{${fill('}')}`],
    ['many variables', `${fill('{{x}}')}!`],
    ['quotes in a variable', `{{${fill("''")}'}}`],
    ['capitals', fill('A')],
    ['small letters', fill('a')],
    ['digits', fill('1')],
    ['words', fill('ab ')],
    ['camel case', fill('aB1')],
    ['dots', fill('a.')],
    ['separators', fill('-_')],
    ['cookies', fill('a=b;')],
    ['preference cookies', `${fill('theme=dark; ')}x`],
    ['equals signs', fill('=')],
    ['semicolons', fill(';')],
    ['token', fill('token_')],
    ['tokens', fill('max tokens ')],
    ['key', fill('Key')],
    ['issue keys', fill('issue-key-')],
    ['cookie', fill('cookie_')],
    ['the letter s', fill('s')],
  ];
  // One name for each rule that looks at the value.
  const NAMES = ['note', 'password', 'tokens', 'projectKey', 'tokenUrl', 'Cookie', 'cookies'];

  const elapsed = (run: () => unknown): number => {
    // The time this process computes, not the clock: other programs must not fail the test.
    const start = process.cpuUsage();
    run();
    const used = process.cpuUsage(start);
    return (used.user + used.system) / 1_000;
  };

  it.each(TEXTS)('as a value: %s', (_label, text) => {
    expect(elapsed(() => containsNestedSecret(text, never))).toBeLessThan(LIMIT_MS);
    for (const name of NAMES) {
      expect(elapsed(() => containsNestedSecret([{ [name]: text }, { name, value: text }, [name, text], { cookies: { [name]: text } }], never))).toBeLessThan(LIMIT_MS);
    }
  });

  it.each(TEXTS)('as a name: %s', (_label, text) => {
    expect(elapsed(() => isSensitiveNestedKey(text))).toBeLessThan(LIMIT_MS);
    expect(elapsed(() => containsNestedSecret([{ [text]: 'x' }, { name: text, value: 'x' }, [text, 'x'], { cookies: { [text]: 'x' } }], never))).toBeLessThan(LIMIT_MS);
  });

  it.each([
    ['list', (name: string, values: string[]) => ({ [name]: values })],
    ['row', (name: string, values: string[]) => ({ name, value: values })],
    ['pair', (name: string, values: string[]) => [[name, values]]],
    ['cookies object', (name: string, values: string[]) => ({ cookies: { [name]: values } })],
  ])('a long name with many values: %s', (_label, build) => {
    // No value is a credential, so that every one of them is looked at.
    const prefix = 'aB1_'.repeat(25_000);
    for (const [name, value] of [[`${prefix}note`, 'x'], [`${prefix}tokens`, '1'], [`${prefix}routingKey`, 'eu'], [`${'_'.repeat(100_000)}theme`, 'dark']]) {
      const values = Array.from({ length: 100_000 }, () => value);
      expect(elapsed(() => containsNestedSecret(build(name, values), never))).toBeLessThan(LIMIT_MS);
    }
  });

  it('a list with many entries, and arrays nested to the depth cap', () => {
    expect(elapsed(() => containsNestedSecret(Array.from({ length: 100_000 }, () => ['note', 'x']), never))).toBeLessThan(LIMIT_MS);
    let nested: unknown = Array.from({ length: 100_000 }, () => '');
    for (let i = 0; i < 60; i++) nested = ['password', nested];
    expect(elapsed(() => containsNestedSecret(nested, never))).toBeLessThan(LIMIT_MS);
  });

  it('a row with every spelling of its label and value columns', () => {
    const spellings = (word: string): string[] => [...word].reduce<string[]>((all, c) => all.flatMap((s) => [...new Set([s + c, s + c.toUpperCase()])]), ['']);
    const row = Object.fromEntries([
      ...['key', 'name', 'header', 'headername', 'header_name'].flatMap(spellings).map((k) => [k, 'tokens']),
      ...['value', 'values'].flatMap(spellings).map((k) => [k, '1'.repeat(5_000)]),
    ]) as Record<string, string>;
    expect(elapsed(() => containsNestedSecret(row, never))).toBeLessThan(LIMIT_MS);
  });

  it('scrubs a long list of samples', () => {
    expect(elapsed(() => scrubVertexSamplesForTemplate(Array.from({ length: 100_000 }, () => ({ source: 'x' }))))).toBeLessThan(LIMIT_MS);
  });
});
