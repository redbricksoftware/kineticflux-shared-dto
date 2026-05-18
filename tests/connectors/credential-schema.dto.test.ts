import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CredentialSchemaDTO } from '../../src/connectors/credential-schema.dto';

describe('CredentialSchemaDTO', () => {
  it('accepts a well-formed ADP schema', () => {
    const dto = plainToInstance(CredentialSchemaDTO, {
      vendor: 'adp',
      testable: true,
      fields: [
        { key: 'clientId', displayName: 'Client ID', type: 'text', required: true },
        { key: 'clientSecret', displayName: 'Client Secret', type: 'password', required: true },
        { key: 'certPem', displayName: 'Client Certificate (PEM)', type: 'pem', required: true, acceptMimeTypes: ['application/x-pem-file'] },
        { key: 'keyPem', displayName: 'Private Key (PEM)', type: 'pem', required: true, acceptMimeTypes: ['application/x-pem-file'] },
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
});
