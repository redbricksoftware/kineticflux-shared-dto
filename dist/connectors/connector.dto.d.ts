import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum';
import { ConnectorCategoryENUM } from '../shared/enums/connectorCategory.enum';
import { ConnectorStatusENUM } from '../shared/enums/connectorStatus.enum';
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
}
export declare class CreateCatalogConnectorDTO {
    vendor: string;
    displayName: string;
    category: ConnectorCategoryENUM;
    icon?: string;
    authType: ConnectorAuthTypeENUM;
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
