import { ConnectorCategoryENUM } from '../../../src/shared/enums/connectorCategory.enum.js';

describe('ConnectorCategoryENUM', () => {
  it('includes SUPPORT', () => {
    expect(ConnectorCategoryENUM.SUPPORT).toBe('SUPPORT');
  });
});
