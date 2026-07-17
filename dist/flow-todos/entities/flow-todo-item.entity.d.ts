import { Relation } from 'typeorm';
import { Organization } from '../../auth/organization.entity.js';
import { User } from '../../auth/user.entity.js';
import { Flow } from '../../runs/flow.entity.js';
import { FlowTodoKindENUM } from '../../shared/enums/flowTodoKind.enum.js';
export declare class FlowTodoItem {
    flowTodoItemId: string;
    organizationId: string;
    organization: Relation<Organization>;
    flowId: string;
    flow: Relation<Flow>;
    text: string;
    kind: FlowTodoKindENUM;
    sortOrder: number;
    completedAt: Date | null;
    completedByUserId: string | null;
    completedBy: Relation<User> | null;
    createdByUserId: string;
    createdBy: Relation<User>;
    createdAt: Date;
    updatedAt: Date;
}
