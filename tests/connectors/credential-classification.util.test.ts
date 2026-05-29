import {
  SECRET_FIELD_TYPES,
  classifyFieldType,
  isSecretFieldType,
  splitCredsByClassification,
} from '../../src/connectors/credential-classification.util.js';
import type { CredentialFieldType, CredentialSchemaDTO } from '../../src/connectors/credential-schema.dto.js';

const schema: CredentialSchemaDTO = {
  vendor: 'adp',
  testable: true,
  fields: [
    { key: 'clientId',     displayName: 'Client ID',     type: 'text',     required: true },
    { key: 'clientSecret', displayName: 'Client Secret', type: 'password', required: true },
    { key: 'certPem',      displayName: 'Cert',          type: 'file',     required: true, accept: ['application/x-pem-file'] },
    { key: 'apiBaseUrl',   displayName: 'Base URL',      type: 'text',     required: false },
  ],
};

describe('splitCredsByClassification', () => {
  it('routes text fields to metadata and password/file fields to vault', () => {
    const result = splitCredsByClassification(schema, {
      clientId: 'cid-1',
      clientSecret: 'shh',
      certPem: '<pem-contents>',
      apiBaseUrl: 'https://api.example.com',
    });
    expect(result.metadata).toEqual({ clientId: 'cid-1', apiBaseUrl: 'https://api.example.com' });
    expect(result.vault).toEqual({ clientSecret: 'shh', certPem: '<pem-contents>' });
  });

  it('omits fields not present in the credsJson (partial input is allowed)', () => {
    const result = splitCredsByClassification(schema, { clientId: 'cid', clientSecret: 'shh' });
    expect(result.metadata).toEqual({ clientId: 'cid' });
    expect(result.vault).toEqual({ clientSecret: 'shh' });
  });

  it('classifies "number", "select", and "url" as metadata (non-secret)', () => {
    const sftpSchema: CredentialSchemaDTO = {
      vendor: 'sftp', testable: true,
      fields: [
        { key: 'host',     displayName: 'Host',     type: 'url',    required: true },
        { key: 'port',     displayName: 'Port',     type: 'number', required: true },
        { key: 'authMode', displayName: 'Mode',     type: 'select', required: true, options: [{value:'password',label:'Password'},{value:'ssh_key',label:'SSH Key'}] },
        { key: 'password', displayName: 'Password', type: 'password', required: false },
      ],
    };
    const result = splitCredsByClassification(sftpSchema, { host: 'sftp://example.com', port: 22, authMode: 'password', password: 's3cr3t' });
    expect(result.metadata).toEqual({ host: 'sftp://example.com', port: 22, authMode: 'password' });
    expect(result.vault).toEqual({ password: 's3cr3t' });
  });

  it("classifies 'pem' as vault (matches web modal's SECRET_FIELD_TYPES)", () => {
    const adpPemSchema: CredentialSchemaDTO = {
      vendor: 'adp', testable: true,
      fields: [
        { key: 'clientId',       displayName: 'Client ID',   type: 'text',     required: true },
        { key: 'clientSecret',   displayName: 'Secret',      type: 'password', required: true },
        { key: 'certificatePem', displayName: 'Cert (PEM)',  type: 'pem',      required: true, accept: ['application/x-pem-file'] },
        { key: 'privateKeyPem',  displayName: 'Key (PEM)',   type: 'pem',      required: true, accept: ['application/x-pem-file'] },
      ],
    };
    const result = splitCredsByClassification(adpPemSchema, {
      clientId: 'cid',
      clientSecret: 'shh',
      certificatePem: '<cert-bytes>',
      privateKeyPem: '<key-bytes>',
    });
    expect(result.metadata).toEqual({ clientId: 'cid' });
    expect(result.vault).toEqual({
      clientSecret: 'shh',
      certificatePem: '<cert-bytes>',
      privateKeyPem: '<key-bytes>',
    });
  });

  it('throws when given a field not declared in the schema', () => {
    expect(() => splitCredsByClassification(schema, { bogus: 'nope' } as unknown as Record<string, unknown>))
      .toThrow(/unknown field "bogus"/);
  });
});

describe('classifyFieldType exhaustiveness', () => {
  // Every known CredentialFieldType variant. If CredentialFieldType grows a new
  // member, this array (and the switch in classifyFieldType) MUST be updated —
  // the switch fails to compile otherwise (assertNever), and this test asserts
  // every variant is classified as exactly 'vault' or 'metadata'.
  const ALL_FIELD_TYPES: CredentialFieldType[] = ['text', 'password', 'url', 'pem', 'file', 'select', 'number'];

  it('classifies every known field type as vault or metadata', () => {
    for (const t of ALL_FIELD_TYPES) {
      const result = classifyFieldType(t);
      expect(result === 'vault' || result === 'metadata').toBe(true);
    }
  });

  it('routes exactly the SECRET_FIELD_TYPES to vault and nothing else', () => {
    for (const t of ALL_FIELD_TYPES) {
      const isSecret = (SECRET_FIELD_TYPES as readonly string[]).includes(t);
      expect(classifyFieldType(t)).toBe(isSecret ? 'vault' : 'metadata');
      expect(isSecretFieldType(t)).toBe(isSecret);
    }
  });

  it('SECRET_FIELD_TYPES contains password, file, and pem', () => {
    expect([...SECRET_FIELD_TYPES].sort()).toEqual(['file', 'password', 'pem']);
  });
});
