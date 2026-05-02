import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { StandardFields } from '../shared/models/standardField.entity';
export declare class Flow {
    flowId: string;
    organizationId: string;
    organization: Relation<Organization>;
    name: string;
    data: object;
    isActive: boolean;
    standardFields: StandardFields;
}
export declare class CreateFlowDTO {
    organizationId: string;
    name: string;
    data?: object;
}
export declare class UpdateFlowDTO {
    name?: string;
    data?: object;
    isActive?: boolean;
}
