/**
 * WEB-QUAL-004: supportsInCanvasCreate is a declared, typed field on Connector /
 * CatalogConnectorDTO instead of web maintaining an independent hardcoded vendor
 * allowlist with no shared source of truth. It is intentionally NOT a persisted
 * column — whether a vendor's credential schema is registered for the in-canvas
 * Create modal is derived from svc's ConnectorRegistryService, not stored per-row.
 */
import 'reflect-metadata';
import { getMetadataArgsStorage } from 'typeorm';
import { Connector } from '../../src/connectors/connector.entity.js';
import { CatalogConnectorDTO } from '../../src/connectors/connector.dto.js';

describe('Connector entity — supportsInCanvasCreate (WEB-QUAL-004)', () => {
  const columns = getMetadataArgsStorage().columns.filter((c) => c.target === Connector);

  it('is NOT registered as a TypeORM column (transient, registry-derived only)', () => {
    const col = columns.find((c) => c.propertyName === 'supportsInCanvasCreate');
    expect(col).toBeUndefined();
  });

  it('is assignable as an optional boolean on a Connector instance', () => {
    const connector = new Connector();
    expect(connector.supportsInCanvasCreate).toBeUndefined();
    connector.supportsInCanvasCreate = true;
    expect(connector.supportsInCanvasCreate).toBe(true);
  });
});

describe('CatalogConnectorDTO — supportsInCanvasCreate (WEB-QUAL-004)', () => {
  it('is assignable as an optional boolean', () => {
    const dto = new CatalogConnectorDTO();
    expect(dto.supportsInCanvasCreate).toBeUndefined();
    dto.supportsInCanvasCreate = false;
    expect(dto.supportsInCanvasCreate).toBe(false);
  });
});
