import { StandardFields } from '../shared/models/standardField.entity.js';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum.js';
import { ConnectorCategoryENUM } from '../shared/enums/connectorCategory.enum.js';
import { ConnectorStatusENUM } from '../shared/enums/connectorStatus.enum.js';
export declare class Connector {
    connectorId: string;
    vendor: string;
    displayName: string;
    category: ConnectorCategoryENUM;
    icon: string | null;
    authType: ConnectorAuthTypeENUM;
    allowedAuthTypes: ConnectorAuthTypeENUM[];
    docsUrl: string | null;
    status: ConnectorStatusENUM;
    deprecationNote: string | null;
    supportsInCanvasCreate?: boolean;
    standardFields: StandardFields;
}
