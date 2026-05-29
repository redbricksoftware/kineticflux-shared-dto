import { validate, validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CredentialFieldDTO, CredentialFieldRequiredWhenDTO, CredentialSchemaDTO, discriminatorFieldKeys } from '../../src/connectors/credential-schema.dto.js';

describe('CredentialSchemaDTO', () => {
  it('accepts a well-formed ADP schema', () => {
    const dto = plainToInstance(CredentialSchemaDTO, {
      vendor: 'adp',
      testable: true,
      fields: [
        { key: 'clientId', displayName: 'Client ID', type: 'text', required: true },
        { key: 'clientSecret', displayName: 'Client Secret', type: 'password', required: true },
        { key: 'certPem', displayName: 'Client Certificate (PEM)', type: 'pem', required: true, accept: ['application/x-pem-file'] },
        { key: 'keyPem', displayName: 'Private Key (PEM)', type: 'pem', required: true, accept: ['application/x-pem-file'] },
      ],
    });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });

  it('rejects unknown field type', () => {
    const dto = plainToInstance(CredentialSchemaDTO, {
      vendor: 'adp',
      testable: false,
      fields: [{ key: 'x', displayName: 'X', type: 'lol', required: true }],
    });
    const errors = validateSync(dto);
    expect(errors.length).toBeGreaterThan(0);
  });

  it('accepts a well-formed SFTP-style schema with select + requiredWhen fields', () => {
    const dto = plainToInstance(CredentialSchemaDTO, {
      vendor: 'sftp',
      testable: true,
      fields: [
        { key: 'host', displayName: 'Host', type: 'text', required: true },
        { key: 'port', displayName: 'Port', type: 'text', required: false },
        { key: 'username', displayName: 'Username', type: 'text', required: true },
        {
          key: 'authMode',
          displayName: 'Auth Mode',
          type: 'select',
          required: true,
          options: [
            { value: 'password', label: 'Password' },
            { value: 'ssh_key', label: 'SSH Private Key' },
            { value: 'ssh_key_with_passphrase', label: 'SSH Private Key + Passphrase' },
          ],
        },
        {
          key: 'password',
          displayName: 'Password',
          type: 'password',
          required: false,
          requiredWhen: { fieldKey: 'authMode', equals: 'password' },
        },
        {
          key: 'privateKey',
          displayName: 'Private Key (PEM)',
          type: 'pem',
          required: false,
          requiredWhen: { fieldKey: 'authMode', equals: ['ssh_key', 'ssh_key_with_passphrase'] },
          accept: ['.pem', '.key', 'application/x-pem-file', 'text/plain'],
        },
        {
          key: 'passphrase',
          displayName: 'Passphrase',
          type: 'password',
          required: false,
          requiredWhen: { fieldKey: 'authMode', equals: 'ssh_key_with_passphrase' },
        },
        { key: 'hostKeyFingerprint', displayName: 'Server Host Key Fingerprint (SHA256:…)', type: 'text', required: false },
      ],
    });
    const errors = validateSync(dto, { whitelist: false });
    expect(errors).toHaveLength(0);
  });

  it('accepts "select" as a valid field type (not rejected by @IsIn)', () => {
    const dto = plainToInstance(CredentialSchemaDTO, {
      vendor: 'test',
      testable: false,
      fields: [
        {
          key: 'mode',
          displayName: 'Mode',
          type: 'select',
          required: true,
          options: [{ value: 'a', label: 'A' }],
        },
      ],
    });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });

  it('rejects a select field with malformed options (non-string value)', () => {
    const dto = plainToInstance(CredentialSchemaDTO, {
      vendor: 'test',
      testable: false,
      fields: [
        {
          key: 'mode',
          displayName: 'Mode',
          type: 'select',
          required: true,
          options: [{ value: 123, label: 'Bad' }],
        },
      ],
    });
    const errors = validateSync(dto);
    expect(errors.length).toBeGreaterThan(0);
  });

  // ── helpUrl (vendor-level, optional) ────────────────────────────────────
  // Drives the info-icon affordance in the web credential modal. Optional,
  // string-typed; renders a "?" link to a kineticflux manual section when set.

  it('accepts a schema with a string helpUrl', () => {
    const dto = plainToInstance(CredentialSchemaDTO, {
      vendor: 's3',
      testable: true,
      helpUrl: 'https://example.com/manual.html#credentials-s3',
      fields: [
        { key: 'accessKeyId', displayName: 'Access Key ID', type: 'text', required: true },
        { key: 'secretAccessKey', displayName: 'Secret Access Key', type: 'password', required: true },
      ],
    });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });

  it('accepts a schema with a relative helpUrl path', () => {
    const dto = plainToInstance(CredentialSchemaDTO, {
      vendor: 's3',
      testable: true,
      helpUrl: '/manual.html#credentials-s3',
      fields: [
        { key: 'accessKeyId', displayName: 'Access Key ID', type: 'text', required: true },
      ],
    });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });

  it('accepts a schema without helpUrl (field is optional)', () => {
    const dto = plainToInstance(CredentialSchemaDTO, {
      vendor: 'adp',
      testable: true,
      fields: [
        { key: 'clientId', displayName: 'Client ID', type: 'text', required: true },
      ],
    });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });

  it('rejects a schema with a non-string helpUrl', () => {
    const dto = plainToInstance(CredentialSchemaDTO, {
      vendor: 's3',
      testable: true,
      helpUrl: 123 as unknown as string,
      fields: [
        { key: 'accessKeyId', displayName: 'Access Key ID', type: 'text', required: true },
      ],
    });
    const errors = validateSync(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(JSON.stringify(errors)).toMatch(/helpUrl/);
  });
});

describe('CredentialFieldDTO validation', () => {
  it('rejects type=select when options is missing', async () => {
    const field = plainToInstance(CredentialFieldDTO, { key: 'mode', displayName: 'Mode', type: 'select', required: true });
    const errors = await validate(field);
    expect(errors.length).toBeGreaterThan(0);
    expect(JSON.stringify(errors)).toMatch(/options/);
  });

  it('rejects type=select when options is empty array', async () => {
    const field = plainToInstance(CredentialFieldDTO, { key: 'mode', displayName: 'Mode', type: 'select', required: true, options: [] });
    const errors = await validate(field);
    expect(errors.length).toBeGreaterThan(0);
  });

  it('accepts type=select with non-empty options', async () => {
    const field = plainToInstance(CredentialFieldDTO, { key: 'mode', displayName: 'Mode', type: 'select', required: true, options: [{value:'a',label:'A'}] });
    const errors = await validate(field);
    expect(errors.length).toBe(0);
  });

  it('accepts type=text without options', async () => {
    const field = plainToInstance(CredentialFieldDTO, { key: 'host', displayName: 'Host', type: 'text', required: true });
    const errors = await validate(field);
    expect(errors.length).toBe(0);
  });
});

describe('discriminatorFieldKeys', () => {
  // The helper drives the credsJsonPatch fast-path / rotate-path decision in
  // svc. Its contract: collect the keys of every field referenced by
  // another field's `requiredWhen.fieldKey`. Schemas without any
  // `requiredWhen` produce an empty set.
  it('collects every key referenced by a requiredWhen.fieldKey (SFTP discriminator)', () => {
    const schema: CredentialSchemaDTO = {
      vendor: 'sftp', testable: true,
      fields: [
        { key: 'host',     displayName: 'Host',     type: 'text',     required: true },
        { key: 'username', displayName: 'Username', type: 'text',     required: true },
        { key: 'authMode', displayName: 'Mode',     type: 'select',   required: true,
          options: [{ value: 'password', label: 'Password' }, { value: 'ssh_key', label: 'SSH Key' }] },
        { key: 'password',   displayName: 'Password',   type: 'password', required: false,
          requiredWhen: { fieldKey: 'authMode', equals: 'password' } },
        { key: 'privateKey', displayName: 'Private Key', type: 'pem', required: false,
          requiredWhen: { fieldKey: 'authMode', equals: ['ssh_key'] } },
      ],
    };
    expect(discriminatorFieldKeys(schema)).toEqual(new Set(['authMode']));
  });

  it('returns an empty set for a schema with no requiredWhen anywhere (ADP)', () => {
    const schema: CredentialSchemaDTO = {
      vendor: 'adp', testable: true,
      fields: [
        { key: 'clientId',       displayName: 'Client ID',     type: 'text',     required: true },
        { key: 'clientSecret',   displayName: 'Client Secret', type: 'password', required: true },
        { key: 'certificatePem', displayName: 'Cert (PEM)',    type: 'pem',      required: true },
        { key: 'privateKeyPem',  displayName: 'Key (PEM)',     type: 'pem',      required: true },
      ],
    };
    expect(discriminatorFieldKeys(schema)).toEqual(new Set());
  });

  it('de-duplicates when multiple fields point at the same discriminator', () => {
    const schema: CredentialSchemaDTO = {
      vendor: 'sftp', testable: true,
      fields: [
        { key: 'authMode', displayName: 'Mode', type: 'select', required: true,
          options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }] },
        { key: 'fieldA', displayName: 'A', type: 'text', required: false,
          requiredWhen: { fieldKey: 'authMode', equals: 'a' } },
        { key: 'fieldB', displayName: 'B', type: 'text', required: false,
          requiredWhen: { fieldKey: 'authMode', equals: 'b' } },
      ],
    };
    expect(discriminatorFieldKeys(schema)).toEqual(new Set(['authMode']));
  });
});

describe('CredentialFieldRequiredWhenDTO.equals (string | string[])', () => {
  function validateEquals(equals: unknown) {
    const dto = plainToInstance(CredentialFieldRequiredWhenDTO, { fieldKey: 'authMode', equals });
    return validateSync(dto);
  }

  it('accepts a single string', () => {
    expect(validateEquals('password')).toHaveLength(0);
  });

  it('accepts an array of strings', () => {
    expect(validateEquals(['ssh_key', 'ssh_key_with_passphrase'])).toHaveLength(0);
  });

  it('accepts an empty array', () => {
    expect(validateEquals([])).toHaveLength(0);
  });

  it('rejects a number', () => {
    const errors = validateEquals(42);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints).toHaveProperty('isStringOrStringArray');
  });

  it('rejects an array containing a non-string', () => {
    const errors = validateEquals(['ok', 7]);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints).toHaveProperty('isStringOrStringArray');
  });
});
