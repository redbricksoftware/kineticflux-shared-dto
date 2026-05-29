import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Flow } from '../runs/flow.entity.js';
import { FlowVersion } from '../runs/flowVersion.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { ConnectorInstance } from './connectorInstance.entity.js';
export declare class ConnectorInstanceUsage {
    connectorInstanceUsageId: string;
    organizationId: string;
    organization: Relation<Organization>;
    connectorInstanceId: string;
    connectorInstance: Relation<ConnectorInstance>;
    flowId: string;
    flow: Relation<Flow>;
    flowVersionId: string;
    flowVersion: Relation<FlowVersion>;
    vertexId: string;
    vertexName: string;
    standardFields: StandardFields;
}
