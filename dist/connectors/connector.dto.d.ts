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
export declare class UpdateCatalogConnectorDTO {
    displayName?: string;
    icon?: string;
    docsUrl?: string;
    status?: ConnectorStatusENUM;
    deprecationNote?: string;
}
