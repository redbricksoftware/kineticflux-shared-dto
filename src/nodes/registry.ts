import type { NodeTypeDef } from './types';
import { httpRequestNodeDef } from './defs/httpRequest';

export const NODE_REGISTRY: Readonly<Record<string, NodeTypeDef>> = Object.freeze({
  [httpRequestNodeDef.typeId]: httpRequestNodeDef,
});
