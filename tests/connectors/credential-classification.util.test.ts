import { splitCredsByClassification } from '../../src/connectors/credential-classification.util';
import type { CredentialSchemaDTO } from '../../src/connectors/credential-schema.dto';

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
