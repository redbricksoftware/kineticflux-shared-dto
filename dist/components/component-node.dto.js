import { VERTEX_SAMPLE_OUTPUTS_KEY } from './component-sample.dto.js';
/** xyflow `node.type` discriminator for component-era vertices. */
export const COMPONENT_NODE_TYPE = 'component';
/**
 * Keys on `node.data` that belong to the step and not to an input of its component. Updating the
 * component must keep them, and the check for unknown inputs must skip them. A name that the live
 * manifest has as an input is an input all the same (the Data Mapper has one called `config`).
 * Not the list for templates: that is RESERVED_NODE_DATA_KEYS, which leaves the samples out on purpose.
 */
export const STEP_DATA_KEYS = new Set(['componentId', 'componentVersion', 'errorPolicy', 'config', VERTEX_SAMPLE_OUTPUTS_KEY]);
