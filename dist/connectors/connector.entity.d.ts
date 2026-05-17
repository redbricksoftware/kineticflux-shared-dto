import { StandardFields } from '../shared/models/standardField.entity';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum';
import { ConnectorCategoryENUM } from '../shared/enums/connectorCategory.enum';
import { ConnectorStatusENUM } from '../shared/enums/connectorStatus.enum';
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
    standardFields: StandardFields;
}
