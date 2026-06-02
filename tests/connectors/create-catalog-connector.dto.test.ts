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

  it('passes with multiple valid enum values', () => {
    const dto = plainToInstance(CreateCatalogConnectorDTO, {
      ...VALID_BASE,
      allowedAuthTypes: [ConnectorAuthTypeENUM.API_KEY, ConnectorAuthTypeENUM.OAUTH2],
    });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });
});
