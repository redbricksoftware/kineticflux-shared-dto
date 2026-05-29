import { InputTypeENUM } from '../../src/shared/enums/index.js';
import type { InputDefinitionDTO } from '../../src/components/index.js';

describe('CONNECTOR_INSTANCE input type', () => {
  it('exists on InputTypeENUM', () => {
    expect(InputTypeENUM.CONNECTOR_INSTANCE).toBe('CONNECTOR_INSTANCE');
  });

  it('typechecks a ConnectorInstance input with vendor discriminator', () => {
    const input: InputDefinitionDTO = {
      type: InputTypeENUM.CONNECTOR_INSTANCE,
      name: 'connectorInstanceId',
      displayName: 'S3 Connection',
      vendor: 's3',
      required: true,
      info: 'S3 connector instance to use.',
    };
    expect(input.type).toBe(InputTypeENUM.CONNECTOR_INSTANCE);
    if (input.type === InputTypeENUM.CONNECTOR_INSTANCE) {
      expect(input.vendor).toBe('s3');
    }
  });

  it('typechecks with an optional default value', () => {
    const input: InputDefinitionDTO = {
      type: InputTypeENUM.CONNECTOR_INSTANCE,
      name: 'connectorInstanceId',
      displayName: 'Slack Connection',
      vendor: 'slack',
      value: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
      required: true,
    };
    if (input.type === InputTypeENUM.CONNECTOR_INSTANCE) {
      expect(input.value).toBe('6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f');
    }
  });
});
