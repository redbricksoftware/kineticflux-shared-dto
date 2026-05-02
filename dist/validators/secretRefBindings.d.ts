import type { NodeTypeDef } from '../nodes/types';
import type { FlowGraph } from '../runs/flow.entity';
import type { SecretRefRow, ValidationError } from './types';
interface CollectedRef {
    nodeId: string;
    fieldName: string;
    secretRefId: string;
}
declare function collectSecretRefs(graph: FlowGraph, registry: Readonly<Record<string, NodeTypeDef>>): CollectedRef[];
export declare function validateSecretRefBindings(graph: FlowGraph, registry: Readonly<Record<string, NodeTypeDef>>, fetched: readonly SecretRefRow[], expectedOrgId: string): ValidationError[];
export { collectSecretRefs };
