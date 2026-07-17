import { FlowTodoKindENUM } from '../../shared/enums/flowTodoKind.enum.js';
export declare class FlowTodoItemRead {
    flowTodoItemId: string;
    flowId: string;
    text: string;
    kind: FlowTodoKindENUM;
    sortOrder: number;
    completedAt: string | null;
    completedByUserId: string | null;
    completedByName: string | null;
    createdByUserId: string;
    createdByName: string;
    createdAt: string;
    updatedAt: string;
}
