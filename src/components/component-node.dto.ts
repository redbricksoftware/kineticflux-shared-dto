import type { FlowNodeData } from '../runs/flow.entity';

/** xyflow `node.type` discriminator for component-era vertices. */
export const COMPONENT_NODE_TYPE = 'component' as const;

/**
 * Shape of `node.data` for an xyflow component vertex.
 * Input values land here in Spec C.5; empty {} in Spec C.
 */
export interface ComponentNodeData extends FlowNodeData {
  componentId: string;
}
