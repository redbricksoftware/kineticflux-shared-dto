import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Flow } from '../runs/flow.entity.js';
import { FlowVersion } from '../runs/flowVersion.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { SecretRef } from './secretRef.entity.js';
export declare class FlowSecretBinding {
    flowSecretBindingId: string;
    organizationId: string;
    organization: Relation<Organization>;
    flowId: string;
    flow: Relation<Flow>;
    flowVersionId: string;
    flowVersion: Relation<FlowVersion>;
    nodeId: string;
    secretRefId: string;
    secretRef: Relation<SecretRef>;
    fieldPath: string;
    standardFields: StandardFields;
}
