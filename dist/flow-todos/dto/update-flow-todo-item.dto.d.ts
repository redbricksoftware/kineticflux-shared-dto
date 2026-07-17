import { FlowTodoKindENUM } from '../../shared/enums/flowTodoKind.enum.js';
export declare class UpdateFlowTodoItemDTO {
    text?: string;
    kind?: FlowTodoKindENUM;
    sortOrder?: number;
    completed?: boolean;
}
