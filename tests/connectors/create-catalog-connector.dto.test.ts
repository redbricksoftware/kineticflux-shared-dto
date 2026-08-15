import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateCatalogConnectorDTO } from '../../src/connectors/connector.dto.js';
import { ConnectorAuthTypeENUM } from '../../src/shared/enums/connectorAuthType.enum.js';
import { ConnectorCategoryENUM } from '../../src/shared/enums/connectorCategory.enum.js';

const VALID_BASE = {
  vendor: 'slack',
  displayName: 'Slack',
  category: ConnectorCategoryENUM.COMMUNICATIONS,
  authType: ConnectorAuthTypeENUM.BOT_TOKEN,
  allowedAuthTypes: [ConnectorAuthTypeENUM.BOT_TOKEN],
};

describe('CreateCatalogConnectorDTO — allowedAuthTypes validation', () => {
  it('passes with a non-empty allowedAuthTypes array', () => {
    const dto = plainToInstance(CreateCatalogConnectorDTO, VALID_BASE);
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });

  it('fails when allowedAuthTypes is an empty array (@ArrayMinSize(1))', () => {
    const dto = plainToInstance(CreateCatalogConnectorDTO, { ...VALID_BASE, allowedAuthTypes: [] });
    const errors = validateSync(dto);
    expect(errors.length).toBeGreaterThan(0);
    const keys = errors.map((e) => e.property);
    expect(keys).toContain('allowedAuthTypes');
  });

  it('fails when allowedAuthTypes contains an invalid enum value (@IsEnum)', () => {
    const dto = plainToInstance(CreateCatalogConnectorDTO, {
      ...VALID_BASE,
      allowedAuthTypes: ['NOT_A_VALID_AUTH_TYPE'],
    });
    const errors = validateSync(dto);
    expect(errors.length).toBeGreaterThan(0);
    const keys = errors.map((e) => e.property);
    expect(keys).toContain('allowedAuthTypes');
  });

  it('fails when allowedAuthTypes is missing entirely', () => {
    const { allowedAuthTypes: _removed, ...withoutField } = VALID_BASE;
    const dto = plainToInstance(CreateCatalogConnectorDTO, withoutField);
    const errors = validateSync(dto);
    expect(errors.length).toBeGreaterThan(0);
    const keys = errors.map((e) => e.property);
    expect(keys).toContain('allowedAuthTypes');
  });

  it('passes with multiple valid enum values (authType === allowedAuthTypes[0])', () => {
    const dto = plainToInstance(CreateCatalogConnectorDTO, {
      ...VALID_BASE,
      authType: ConnectorAuthTypeENUM.API_KEY,
      allowedAuthTypes: [ConnectorAuthTypeENUM.API_KEY, ConnectorAuthTypeENUM.OAUTH2],
    });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });
});

describe('CreateCatalogConnectorDTO — authType/allowedAuthTypes cross-field invariant', () => {
  it('passes when the single allowed entry equals authType (single-auth vendor)', () => {
    const dto = plainToInstance(CreateCatalogConnectorDTO, {
      ...VALID_BASE,
      authType: ConnectorAuthTypeENUM.OAUTH2,
      allowedAuthTypes: [ConnectorAuthTypeENUM.OAUTH2],
    });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });

  it('passes when authType is the FIRST of a multi-auth allowed set', () => {
    const dto = plainToInstance(CreateCatalogConnectorDTO, {
      ...VALID_BASE,
      authType: ConnectorAuthTypeENUM.OAUTH2,
      allowedAuthTypes: [ConnectorAuthTypeENUM.OAUTH2, ConnectorAuthTypeENUM.BOT_TOKEN],
    });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });

  it('fails when authType is absent from allowedAuthTypes entirely', () => {
    const dto = plainToInstance(CreateCatalogConnectorDTO, {
      ...VALID_BASE,
      authType: ConnectorAuthTypeENUM.OAUTH2,
      allowedAuthTypes: [ConnectorAuthTypeENUM.BOT_TOKEN],
    });
    const errors = validateSync(dto);
    expect(errors.length).toBeGreaterThan(0);
    const keys = errors.map((e) => e.property);
    expect(keys).toContain('allowedAuthTypes');
  });

  it('fails when authType is present but NOT the first entry (order matters)', () => {
    const dto = plainToInstance(CreateCatalogConnectorDTO, {
      ...VALID_BASE,
      authType: ConnectorAuthTypeENUM.OAUTH2,
      allowedAuthTypes: [ConnectorAuthTypeENUM.BOT_TOKEN, ConnectorAuthTypeENUM.OAUTH2],
    });
    const errors = validateSync(dto);
    expect(errors.length).toBeGreaterThan(0);
    const keys = errors.map((e) => e.property);
    expect(keys).toContain('allowedAuthTypes');
    const authTypeError = errors.find((e) => e.property === 'allowedAuthTypes');
    expect(Object.keys(authTypeError?.constraints ?? {})).toContain('authTypeIsFirstAllowed');
  });
});

describe('CreateCatalogConnectorDTO — vendor slug + displayName guards', () => {
  it('passes for a valid lowercase slug with dash/underscore/digits', () => {
    for (const vendor of ['slack', 'generic_http', 'aws-bedrock', 'zoho-crm', 'auth0']) {
      const dto = plainToInstance(CreateCatalogConnectorDTO, { ...VALID_BASE, vendor });
      const errors = validateSync(dto);
      expect(errors).toHaveLength(0);
    }
  });

  it('rejects an empty vendor', () => {
    const dto = plainToInstance(CreateCatalogConnectorDTO, { ...VALID_BASE, vendor: '' });
    const errors = validateSync(dto);
    const keys = errors.map((e) => e.property);
    expect(keys).toContain('vendor');
  });

  it('rejects an uppercase vendor', () => {
    const dto = plainToInstance(CreateCatalogConnectorDTO, { ...VALID_BASE, vendor: 'UPPER' });
    const errors = validateSync(dto);
    const keys = errors.map((e) => e.property);
    expect(keys).toContain('vendor');
    const vendorError = errors.find((e) => e.property === 'vendor');
    expect(Object.keys(vendorError?.constraints ?? {})).toContain('matches');
  });

  it('rejects a vendor with surrounding whitespace', () => {
    const dto = plainToInstance(CreateCatalogConnectorDTO, { ...VALID_BASE, vendor: ' x ' });
    const errors = validateSync(dto);
    const keys = errors.map((e) => e.property);
    expect(keys).toContain('vendor');
  });

  it('rejects an empty displayName', () => {
    const dto = plainToInstance(CreateCatalogConnectorDTO, { ...VALID_BASE, displayName: '' });
    const errors = validateSync(dto);
    const keys = errors.map((e) => e.property);
    expect(keys).toContain('displayName');
  });
});
