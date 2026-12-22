import { InputTypeENUM } from '../enums/inputType.enum.js';

export type CompatibleJsType = 'string' | 'number' | 'boolean' | 'object' | 'array' | 'any';

/**
 * WEB-ARCH-002: canonical InputTypeENUM -> primitive-JS-type compatibility map used
 * during component-version upgrade (§7 of the component-lifecycle-versioning spec) to
 * decide whether a vertex's existing input value is still valid after a manifest bump.
 *
 * Single source of truth for BOTH runner's engine (runner/src/engine/upgradeVertex.ts)
 * and web's browser-side mirror (web/src/pages/FlowsCanvasPage/updateComponents/applyUpgrade.ts,
 * which cannot import the runner package — it pulls NestJS/TypeORM transitively into the
 * browser). Before this table was lifted here, both sides hand-maintained independent
 * copies and had already drifted once: CONNECTOR_INSTANCE and JSON_SCHEMA were missing
 * from web's copy, silently nulling connector bindings and JSON schemas during upgrade.
 *
 * `Record<InputTypeENUM, CompatibleJsType>` enforces exhaustiveness — adding a new
 * InputTypeENUM member without a corresponding entry here is a compile error in every
 * consumer. A VALUE change to an existing mapping is NOT caught by the type system;
 * changing this map changes upgrade behavior for every consumer simultaneously.
 */
export const COMPATIBLE_JS_TYPES: Record<InputTypeENUM, CompatibleJsType> = {
  [InputTypeENUM.STRING]: 'string',
  [InputTypeENUM.MULTILINE_STRING]: 'string',
  [InputTypeENUM.SECRET]: 'string',
  [InputTypeENUM.SECRET_FILE]: 'string',
  [InputTypeENUM.DROPDOWN]: 'string',
  [InputTypeENUM.TAB]: 'string',
  [InputTypeENUM.INTEGER]: 'number',
  [InputTypeENUM.BOOLEAN]: 'boolean',
  [InputTypeENUM.MULTISELECT]: 'array',
  // Any JSON value: a list, text, a number, a boolean or a {{template}} as well as an object.
  [InputTypeENUM.DATA]: 'any',
  [InputTypeENUM.TABLE]: 'array',
  [InputTypeENUM.DATA_MAPPER_CONFIG]: 'object',
  [InputTypeENUM.HANDLE]: 'any',
  [InputTypeENUM.CONNECTOR_INSTANCE]: 'string',
  [InputTypeENUM.JSON_SCHEMA]: 'object',
};
