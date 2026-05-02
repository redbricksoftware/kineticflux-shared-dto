import { Relation } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity';
import { Organization } from './organization.entity';
import { Role } from './role.entity';
import { User } from './user.entity';
export declare class RoleMembership {
    roleMembershipId: string;
    role: Relation<Role>;
    roleId: string;
    user: Relation<User>;
    userId: string;
    organization?: Relation<Organization>;
    organizationId?: string;
    isActive: boolean;
    deactivatedAt?: Date;
    standardFields: StandardFields;
}
