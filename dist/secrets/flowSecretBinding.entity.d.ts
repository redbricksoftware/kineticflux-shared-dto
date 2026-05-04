import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { Flow } from '../runs/flow.entity';
import { StandardFields } from '../shared/models/standardField.entity';
import { SecretRef } from './secretRef.entity';
export declare class FlowSecretBinding {
    flowSecretBindingId: string;
    organizationId: string;
    organization: Relation<Organization>;
    flowId: string;
    flow: Relation<Flow>;
    nodeId: string;
    secretRefId: string;
    secretRef: Relation<SecretRef>;
    fieldPath: string;
    standardFields: StandardFields;
}
