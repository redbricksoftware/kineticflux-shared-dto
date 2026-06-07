import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { User } from '../auth/user.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { type FlowGraph } from './flow.entity.js';
import type { FlowInterfaceDTO } from './flowInterface.dto.js';
export declare class FlowVersion {
    flowVersionId: string;
    organizationId: string;
    organization: Relation<Organization>;
    flowId: string;
    flow: Relation<unknown>;
    versionNumber: number;
    data: FlowGraph;
    flowInterface: FlowInterfaceDTO | null;
    publishedAt: Date | null;
    createdByUserId: string;
    createdByUser: Relation<User>;
    standardFields: StandardFields;
}
export declare class FlowVersionRowDTO {
    flowVersionId: string;
    flowId: string;
    organizationId: string;
    versionNumber: number;
    publishedAt: Date | null;
    createdByUserId: string;
    createdAt: Date | null;
}
/** Returned by GET /versions/:versionId — adds the graph payload. */
export declare class FlowVersionDetailDTO extends FlowVersionRowDTO {
    data: FlowGraph;
}
