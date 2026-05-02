import type { NodeTypeDef } from '../nodes/types';
import type { FlowGraph } from '../runs/flow.entity';
import type { ValidationError } from './types';
export declare function validateFlowGraphStructure(graph: FlowGraph, registry: Readonly<Record<string, NodeTypeDef>>): ValidationError[];
