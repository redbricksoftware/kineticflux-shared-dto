import { Relation } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Organization } from './organization.entity.js';
import { Role } from './role.entity.js';
import { User } from './user.entity.js';
export declare class RoleMembership {
    roleMembershipId: string;
    roleId: string;
    role: Relation<Role>;
    userId: string;
    user: Relation<User>;
    organizationId?: string | null;
    organization?: Relation<Organization>;
    isActive: boolean;
    deactivatedAt?: Date;
    standardFields: StandardFields;
}
