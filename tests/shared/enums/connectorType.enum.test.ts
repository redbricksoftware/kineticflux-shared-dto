import { ConnectorTypeENUM } from '../../../src/shared/enums/connectorType.enum';

describe('ConnectorTypeENUM', () => {
  it('includes ZENDESK', () => {
    expect(ConnectorTypeENUM.ZENDESK).toBe('ZENDESK');
  });
});
