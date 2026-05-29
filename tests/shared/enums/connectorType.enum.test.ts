import { ConnectorTypeENUM } from '../../../src/shared/enums/connectorType.enum.js';

describe('ConnectorTypeENUM', () => {
  it('includes ZENDESK', () => {
    expect(ConnectorTypeENUM.ZENDESK).toBe('ZENDESK');
  });
});
