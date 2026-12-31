/**
 * What the engine and svc have in common, without NestJS, TypeORM and `node:` imports. Hiding secrets needs `Buffer`, so
 * it is not for the browser.
 */

export {
  augmentAllManifestsWithErrorPort,
  augmentManifestsWithErrorPort,
} from './augmentManifestsWithErrorPort.js';
export {
  mapFlowDataToEngineGraph,
  type EngineGraph,
  type FlowGraphEdgeInput,
  type FlowGraphInput,
  type FlowGraphNodeInput,
} from './mapFlowDataToEngineGraph.js';
export {
  READS_BY_METHOD,
  mayMakeAgain,
  stepReadsOnly,
  stepWrites,
} from './readsOnly.js';
export {
  savedOutputsToMakeAgain,
  type SavedOutputComponent,
} from './savedOutputs.js';
export { AUDIT_MAX_BYTES } from '../runs/auditPayloadLimit.js';
export {
  redactContentBlockSecrets,
  redactSecrets,
} from './redactor.js';
export {
  escapedFormsOf,
  foldEscapes,
  redactPlaces,
  wholeBase64Place,
  type Place,
  type SecretForms,
} from './escapedText.js';
export {
  MIN_SECRET_LENGTH,
  SecretTexts,
} from './secretTexts.js';
export { mapDeep } from './mapDeep.js';
export {
  changesOneRow,
  mayApplyInPart,
  repeatSafetyOfHttpMethod,
  repeatSafetyOfHttpRequest,
  repeatSafetyOfSql,
  repeatSafetyOfVendorRequest,
  resolveRepeatSafety,
  type HttpRequestMeta,
  type RepeatSafety,
  type RepeatSafetyDeclaration,
} from './repeatSafetyPure.js';
export type { EdgeData, GraphData, VertexData } from './graphTypes.js';
