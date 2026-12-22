import type { ComponentManifestDTO } from '../components/component.dto.js';
import type { FlowGraph } from '../runs/flow.entity.js';
import type { FlowGraphWarning } from '../validators/types.js';
import { type JoinEdge, type JoinStep } from './joinAnalysis.js';
type ManifestLookup = (componentId: string) => ComponentManifestDTO | undefined;
/** How the outputs of a component deliver, for `analyzeJoins`. */
export declare function joinStepOf(id: string, manifest: Pick<ComponentManifestDTO, 'outputs'> | undefined, componentId: string): JoinStep;
/** The edges between the steps of a graph, for `analyzeJoins` and `loopScopes`. */
export declare function joinEdgesOf(graph: Pick<FlowGraph, 'nodes' | 'edges'>, manifestOf: ManifestLookup): JoinEdge[];
/**
 * Steps that no run can ever execute successfully: no combination of outcomes both
 * starts them (THE JOIN RULE in joinAnalysis.ts) and supplies every required input.
 * An input counts as supplied by a literal, a default, or an edge that delivers.
 * A required input that only the user can type is left to MISSING_REQUIRED_INPUT.
 *
 * These are warnings. The rest of the flow works, so publishing is not refused.
 */
export declare function findDeadSteps(graph: FlowGraph, manifestOf: ManifestLookup): FlowGraphWarning[];
export {};
