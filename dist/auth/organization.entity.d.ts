import { StandardFields } from '../shared/models/standardField.entity';
export declare class Organization {
    organizationId: string;
    name: string;
    slug: string;
    isActive: boolean;
    standardFields: StandardFields;
}
