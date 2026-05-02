import { Relation } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity';
import { Organization } from './organization.entity';
import { Role } from './role.entity';
import { User } from './user.entity';
export declare class RoleMembership {
    roleMembershipId: string;
    roleId: string;
    role: Relation<Role>;
    userId: string;
    user: Relation<User>;
    organizationId?: string;
    organization?: Relation<Organization>;
    isActive: boolean;
    deactivatedAt?: Date;
    standardFields: StandardFields;
}
