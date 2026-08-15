import { type ValidationOptions } from 'class-validator';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum.js';
import { ConnectorCategoryENUM } from '../shared/enums/connectorCategory.enum.js';
import { ConnectorStatusENUM } from '../shared/enums/connectorStatus.enum.js';
export declare class CatalogConnectorDTO {
    connectorId: string;
    vendor: string;
    displayName: string;
    category: ConnectorCategoryENUM;
    icon: string | null;
    authType: ConnectorAuthTypeENUM;
    allowedAuthTypes: ConnectorAuthTypeENUM[];
    status: ConnectorStatusENUM;
    docsUrl: string | null;
    deprecationNote: string | null;
    supportsInCanvasCreate?: boolean;
}
/**
 * Applies {@link AuthTypeIsFirstAllowedConstraint} to the decorated property.
 * Place on `allowedAuthTypes`; validation fails when its first element differs
 * from the sibling `authType`.
 */
export declare function IsAuthTypeFirstAllowed(validationOptions?: ValidationOptions): PropertyDecorator;
/**
 * Catalog-admin WRITE contract for creating a catalog `Connector` row (the
 * companion to the read-only {@link CatalogConnectorDTO}).
 *
 * UNWIRED as of 2026-08-15 (connectordto-1-2): no non-test importer exists.
 * svc's catalog surface is READ-ONLY, and `ConnectorSeed` builds plain
 * `Omit<Connector, …>` objects that bypass class-validator entirely — so these
 * decorators (including the cross-field {@link IsAuthTypeFirstAllowed} and the
 * vendor-slug guard) never run against real traffic today. They are the
 * aspirational validation contract a future catalog-admin CRUD endpoint must
 * adopt; keep them correct so that endpoint inherits enforcement for free.
 * Wiring such an endpoint is out of scope here.
 */
export declare class CreateCatalogConnectorDTO {
    vendor: string;
    displayName: string;
    category: ConnectorCategoryENUM;
    icon?: string;
    authType: ConnectorAuthTypeENUM;
    allowedAuthTypes: ConnectorAuthTypeENUM[];
    docsUrl?: string;
    status?: ConnectorStatusENUM;
    deprecationNote?: string;
}
/**
 * Catalog-admin WRITE contract for patching an existing catalog `Connector`.
 * Carries only the mutable presentation/lifecycle fields — `vendor`, `authType`,
 * and `allowedAuthTypes` are immutable post-create and intentionally absent, so
 * the {@link IsAuthTypeFirstAllowed} cross-field invariant has nothing to guard
 * here.
 *
 * UNWIRED as of 2026-08-15 for the same reason as {@link CreateCatalogConnectorDTO}
 * (connectordto-1-2): svc's catalog is read-only and no endpoint consumes this
 * DTO, so its validators are aspirational until a catalog-admin CRUD endpoint
 * lands.
 */
export declare class UpdateCatalogConnectorDTO {
    displayName?: string;
    icon?: string;
    docsUrl?: string;
    status?: ConnectorStatusENUM;
    deprecationNote?: string;
}
