import { ComponentCategoryENUM } from '../shared/enums/componentCategory.enum.js';
import { ComponentKindENUM } from '../shared/enums/componentKind.enum.js';
import { InputTypeENUM } from '../shared/enums/inputType.enum.js';
import type { DataMapperConfigInputDTO } from './data-mapper/data-mapper-input-definition.dto.js';
import type { JsonSchemaInputDTO } from './llm-extract/json-schema-input.dto.js';
import type { ComponentCostContractDTO } from '../cost/component-cost-contract.dto.js';
import type { ComponentChangelogEntry } from './component-changelog.dto.js';
import type { ComponentOutputSampleDTO, SamplePolicyENUM } from './component-sample.dto.js';

export const ERROR_OUTPUT_HANDLE = '__error__';

export interface ConnectorAuthInputMetadataDTO {
  scope: 'connector';
  fieldKey: string;
}

// ─── Common fields shared by every input variant ─────────────────────────────
export interface CommonInputFields {
  name: string;             // unique within a component, used as the keyed property on the instance
  displayName: string;      // human-readable label
  info?: string;            // tooltip / help text
  required?: boolean;
  advanced?: boolean;       // hide behind an "Advanced" disclosure in the palette UI
  /** Optional disambiguation note for AI agents. Use when the display name or
   *  common user phrasing differs from the snake_case `name` key, e.g. when a
   *  field has an acronym or alias ("Also called 'AOID' or 'worker ID'").
   *  Propagates through the manifest and is included in AI context automatically. */
  aiHint?: string;
  /** Optional metadata that marks this input as connector authentication state
   *  managed by flow-level auth profiles. */
  auth?: ConnectorAuthInputMetadataDTO;
  /** Names of other inputs whose values gate this input's visibility / requiredness
   *  via `activeWhen`. Independently used by `DropdownInputDTO.optionsByDep` to key
   *  per-dep option lists. May be empty when only `activeWhen` is set. */
  dependsOn?: string[];
  /** Input-level visibility / requiredness gate. When set, this input is treated
   *  as inactive unless every (k,v) pair matches `node.data[k] === v`. Inactive
   *  inputs are hidden by the canvas renderer and their `required: true` is
   *  ignored by svc-side completeness validation. Values may be strings, numbers,
   *  or booleans because gating inputs can be boolean/integer. Matches the
   *  semantics already used by `LoadOptionsDeclaration.activeWhen`. */
  activeWhen?: Record<string, string | number | boolean>;
}

// ─── Input variants ──────────────────────────────────────────────────────────
export interface SecretInputDTO extends CommonInputFields {
  type: InputTypeENUM.SECRET;
  // No `value` — secrets never have manifest defaults.
}

export interface SecretFileInputDTO extends CommonInputFields {
  type: InputTypeENUM.SECRET_FILE;
  fileTypes: string[];      // e.g., ['pem', 'crt']
}

/**
 * Opt-out from the flow-level `{{nodeId.output}}` template grammar, available on
 * the raw-text input variants (STRING / MULTILINE_STRING) only.
 *
 * Absent (the default) ⇒ `{{…}}` in this input is parsed as a node reference:
 * svc rejects unknown refs at publish (TEMPLATE_UNKNOWN_NODE_REF) and the
 * executor substitutes upstream outputs before `build()` runs.
 *
 * `false` ⇒ the component owns the braces. Every gate passes the LITERAL value
 * through untouched: svc skips the input during graph validation, the executor
 * never calls resolveTemplate on it, and the canvas suppresses the node-ref chip
 * preview and the template-picker affordance. Set this on inputs whose
 * documented syntax is another `{{…}}` dialect — Handlebars in
 * `core.template-render`, `{{key}}` interpolation in `core.logger` — where the
 * flow-level grammar would otherwise make the component's own syntax
 * unpublishable AND unrunnable.
 *
 * Consequence to weigh before setting it: an opted-out input can no longer pull
 * values from upstream vertices via `{{…}}`. It must receive them through a
 * wired edge (or, for template-render, through the `data` context input), so
 * turning the flag on for an existing input is a `breaking: true` manifest bump.
 *
 * Deliberately NOT on `DataInputDTO`, even though svc and the executor scan DATA
 * values for `{{…}}` too. A DATA input's stored value is PARSED JSON (the canvas
 * editor rejects anything that doesn't `JSON.parse`), so braces inside its
 * object values are never scanned in the first place and no collision exists.
 * The only way a DATA value is a string is the template picker binding it whole
 * (`'{{node.out}}'`) or embedding refs in JSON text — always a genuine node
 * reference. Opting a DATA input out would leave that string unresolved and then
 * fail manifest validation with INVALID_TYPE (expected object), so the flag is
 * unrepresentable there rather than merely discouraged.
 *
 * Only `false` is meaningful — the flag exists solely to disable. Consumers that
 * receive manifests over the wire must read it defensively
 * (`'templateExpressions' in x && x.templateExpressions === false`); an older
 * runner pin simply omits it and gets today's always-on behavior.
 */
export interface TemplateExpressionOptOut {
  templateExpressions?: false;
}

export interface StringInputDTO extends CommonInputFields, TemplateExpressionOptOut {
  type: InputTypeENUM.STRING;
  value?: string;
  /** When true, the input renders without a left-edge handle dot. Used for
   *  connector-specific inputs where wiring upstream values doesn't apply
   *  (e.g. an Ollama base URL that must be a literal). Default false. */
  noHandle?: boolean;
  /** When true, the input renders disabled (display-only). Used for fields
   *  whose value is computed/auto-generated by the platform (e.g. webhook
   *  endpoint URL, API key). Default false. */
  readOnly?: boolean;
  /** When true, NodeInputForm shows a one-click Copy button next to the
   *  input. Pairs with readOnly: true for endpoint/API-key style fields. */
  copyButton?: boolean;
}

export interface MultilineStringInputDTO extends CommonInputFields, TemplateExpressionOptOut {
  type: InputTypeENUM.MULTILINE_STRING;
  value?: string;
  /** When true, the input renders without a left-edge handle dot. Used for
   *  connector-specific inputs where wiring upstream values doesn't apply
   *  (e.g. an Ollama base URL that must be a literal). Default false. */
  noHandle?: boolean;
  /** When true, the input renders disabled (display-only). */
  readOnly?: boolean;
  /** When true, NodeInputForm shows a one-click Copy button next to the
   *  textarea. */
  copyButton?: boolean;
}

export interface DropdownInputDTO extends CommonInputFields {
  type: InputTypeENUM.DROPDOWN;
  options: string[];
  value?: string;
  realTimeRefresh?: boolean; // re-render the form when the value changes
  /** When true, the input renders without a left-edge handle dot. Used for
   *  connector-specific inputs where wiring upstream values doesn't apply
   *  (e.g. an Ollama base URL that must be a literal). Default false. */
  noHandle?: boolean;
  /** Names of other inputs whose values trigger an option re-derivation. */
  dependsOn?: string[];
  /** Static option lists keyed by `dependsOn[0]`'s value. */
  optionsByDep?: Record<string, string[]>;
  /** Declares this dropdown as svc-loadable. Implementing component must
   *  provide a `static async loadOptions(...)` method. */
  loadOptions?: LoadOptionsDeclaration;
}

export interface MultiselectInputDTO extends CommonInputFields {
  type: InputTypeENUM.MULTISELECT;
  options: string[];
  value?: string[];
  /** When true, the input renders without a left-edge handle dot. Used for
   *  connector-specific inputs where wiring upstream values doesn't apply
   *  (e.g. an Ollama base URL that must be a literal). Default false. */
  noHandle?: boolean;
}

export interface BooleanInputDTO extends CommonInputFields {
  type: InputTypeENUM.BOOLEAN;
  value?: boolean;
  /** When true, the input renders without a left-edge handle dot. Used for
   *  connector-specific inputs where wiring upstream values doesn't apply
   *  (e.g. an Ollama base URL that must be a literal). Default false. */
  noHandle?: boolean;
}

export interface IntegerInputDTO extends CommonInputFields {
  type: InputTypeENUM.INTEGER;
  value?: number;
  /** When true, the input renders without a left-edge handle dot. Used for
   *  connector-specific inputs where wiring upstream values doesn't apply
   *  (e.g. an Ollama base URL that must be a literal). Default false. */
  noHandle?: boolean;
}

/** Configuration for an svc-loadable dropdown. The component must implement
 *  a `static async loadOptions(...)` method that the svc invokes. */
export interface LoadOptionsDeclaration {
  /** Where the loadOptions invocation is dispatched. Only 'svc' is supported in v1. */
  source: 'svc';
  /** Hostname allowlist enforced by the svc-side SSRF guard. Exact match,
   *  or wildcard subdomain via `*.example.com`. Internal/metadata IPs are
   *  always denied regardless of this list (see svc/src/components/services/ssrfGuard.ts). */
  allowedHosts: string[];
  /** Optional gating: only fire loadOptions when these input values match
   *  the supplied snapshot keys. Useful when one dropdown is loadable
   *  for some `dependsOn` values and declarative for others. Values may be
   *  strings, numbers, or booleans because `dependsOn` inputs can come
   *  from boolean (`Input.boolean`) or integer (`Input.integer`) inputs. */
  activeWhen?: Record<string, string | number | boolean>;
}

export interface TableColumnDTO {
  name: string;
  displayName?: string;
  /** Cell type for the palette renderer. 'any' means free-form. */
  type: 'string' | 'number' | 'any';
}
export interface TableInputDTO extends CommonInputFields {
  type: InputTypeENUM.TABLE;
  tableSchema: TableColumnDTO[];
  value?: Record<string, unknown>[];
}

export interface DataInputDTO extends CommonInputFields {
  type: InputTypeENUM.DATA;
  // `data` inputs accept arbitrary JSON-ish values from upstream Data outputs.
  /** When true, the input renders without a left-edge handle dot. Used for
   *  connector-specific inputs where wiring upstream values doesn't apply
   *  (e.g. an Ollama base URL that must be a literal). Default false. */
  noHandle?: boolean;
}

export interface HandleInputDTO extends CommonInputFields {
  type: InputTypeENUM.HANDLE;
  /** One or more accepted handle type names; the producer's output handleType must match one of these. */
  accepts: string | string[];
}

export interface TabInputDTO extends CommonInputFields {
  type: InputTypeENUM.TAB;
  options: string[];
  value?: string;
  /** When true, the input renders without a left-edge handle dot. Used for
   *  connector-specific inputs where wiring upstream values doesn't apply
   *  (e.g. an Ollama base URL that must be a literal). Default false. */
  noHandle?: boolean;
}

/** Picker input that binds a vertex to a ConnectorInstance row. The canvas
 *  renders a vendor-scoped picker (filtered by `vendor`) plus an inline
 *  "Create new" affordance that opens the ConnectorInstanceFormDialog
 *  pre-filled with this vendor. Runtime resolves the chosen id via
 *  `ctx.connectorInstanceResolver`. Default value is almost always undefined
 *  since instance ids are org-specific. */
export interface ConnectorInstanceInputDTO extends CommonInputFields {
  type: InputTypeENUM.CONNECTOR_INSTANCE;
  /** Vendor slug the picker filters by, e.g. 's3', 'sftp', 'slack'. Must
   *  match the catalog Connector.vendor of every instance shown. */
  vendor: string;
  /** Optional default — almost always undefined. */
  value?: string;
}

export type InputDefinitionDTO =
  | SecretInputDTO
  | SecretFileInputDTO
  | StringInputDTO
  | MultilineStringInputDTO
  | DropdownInputDTO
  | MultiselectInputDTO
  | BooleanInputDTO
  | IntegerInputDTO
  | TableInputDTO
  | DataInputDTO
  | HandleInputDTO
  | TabInputDTO
  | ConnectorInstanceInputDTO
  | DataMapperConfigInputDTO
  | JsonSchemaInputDTO;

/** The input variants whose values are scanned for `{{…}}` node references by
 *  svc's graph validator and the runner's executor. Consumers narrow to this
 *  union before reading `templateExpressions` — note the DATA arm does not carry
 *  the flag (see `TemplateExpressionOptOut`), so read it with an `in` check. */
export type TemplateEligibleInputDTO = StringInputDTO | MultilineStringInputDTO | DataInputDTO;

// ─── Output variants ─────────────────────────────────────────────────────────
export interface HandleOutputDTO {
  type: 'HANDLE';
  name: string;
  displayName: string;
  /** The runtime handle-type identifier the value will carry, e.g., 'ADPConnection' or 'Tool[]'. */
  handleType: string;
  /** When true, this output is fed by build() failures. Canonical handleType for error ports: 'Error'. */
  errorPort?: boolean;
  /**
   * If true, this handle output carries secrets (auth tokens, API keys,
   * mTLS private keys, etc.) and MUST be stripped from FlowRun.result
   * persistence. Default false — most handles are typed wiring (e.g.,
   * `'json'` for Data Mapper, `'Tool[]'` for LangChain) and are
   * user-facing data that should appear in the run inspector.
   *
   * Set true on Connection-shaped outputs from connector auth components
   * (ADPConnection, SlackConnection, etc.).
   */
  secret?: boolean;
  /**
   * If true, the executor treats a `null` value on this output as a signal
   * to skip all downstream vertices connected to this handle. Used by
   * IfThenSplit to skip the unselected branch without an error.
   * Default false (undefined = false).
   */
  conditionalOutput?: boolean;
}
export interface DataOutputDTO {
  type: 'DATA';
  name: string;
  displayName: string;
  /**
   * Effective handleType for canvas-side connection compatibility. DATA
   * outputs are pipeable downstream just like HANDLE outputs — they default
   * to 'json' so any Input.handle({accepts: 'json'}) target accepts them.
   * The DATA-vs-HANDLE distinction remains for inspector display purposes
   * (DATA outputs are the user-facing "result" leaves).
   */
  handleType?: string;
  /**
   * If true, this DATA output carries secrets (decrypted credentials,
   * tokens, etc.) and MUST be stripped from FlowRun.result persistence,
   * mirroring `HandleOutputDTO.secret`. Default false — most DATA outputs
   * are user-facing result leaves that should appear in the run inspector.
   */
  secret?: boolean;
}
export type OutputDefinitionDTO = HandleOutputDTO | DataOutputDTO;

// ─── Manifest ────────────────────────────────────────────────────────────────
/**
 * When a run of a step changes nothing outside the run (svc-016-05): `true` is always, the others depend
 * on an input. An input that nobody knows before the run never counts as reading.
 *  - `oneOf`: the input has one of these values. `default` is what an input that is not set stands for.
 *  - `sql`: the input is a statement that only reads.
 *  - `actionsOf`: the input lists actions (`componentName`) of the vendor that the input `actionsOf` names, and all of them only read.
 */
export type ReadsOnlyDTO =
  | true
  | { input: string; oneOf: ReadonlyArray<string>; default?: string }
  | { input: string; sql: true }
  | { input: string; actionsOf: string };

export interface ComponentManifestDTO {
  /** `${vendor}.${name}` — flow-JSON-stable. Renaming requires migration. */
  componentId: string;
  vendor: string;            // 'adp', 'system', 'anthropic', etc.
  name: string;              // snake_case, unique within the vendor
  displayName: string;
  description: string;
  icon: string;              // lucide name OR vendor logo identifier
  category: ComponentCategoryENUM;
  kind: ComponentKindENUM;
  version: number;           // bump on breaking input/output changes
  /**
   * Append-only history of bumps. The entry with version === manifest.version
   * is the "current" entry; older entries describe how the component reached
   * the current version. Sorted ascending by version. Empty array allowed
   * for a never-bumped v1 component.
   *
   * Spec: docs/superpowers/specs/2026-05-15-component-lifecycle-versioning-and-update-modal-design.md §3.2
   */
  changelog: ReadonlyArray<ComponentChangelogEntry>;
  documentation?: string;    // optional URL
  inputs: InputDefinitionDTO[];
  outputs: OutputDefinitionDTO[];

  /** Short AI-facing description used by the Assist feature for matching and search. */
  aiSummary?: string;
  /** Free-form usage guidance ("when / why / how to use this component") for AI agents. */
  aiSystemPromptNotes?: string;
  /** When false, the per-component Assist popover is hidden for vertices of this component. Default true. */
  assistEnabled?: boolean;

  /** Optional declarative cost metadata. Components without a costContract contribute $0. */
  costContract?: ComponentCostContractDTO;

  /** Human-readable vendor label for palette grouping (e.g. 'Slack', 'Google Drive').
   *  Set when this component should group under a vendor parent in the palette and
   *  manual.html sidebar. Components without it render flat in their section.
   *  Spec: docs/superpowers/specs/2026-05-15-palette-vendor-grouping-design.md */
  vendorDisplayName?: string;

  /** Lucide icon name or vendor logo identifier rendered next to the vendor
   *  parent row. Required when `vendorDisplayName` is set; ignored otherwise. */
  vendorIcon?: string;

  /** When true, this component is hidden from the palette catalog. Used for
   *  components that must exist in the manifest (e.g. for runner resolution)
   *  but should not be draggable by the user (e.g. LoopEnd, which is auto-
   *  placed by the Loop paired-drop). */
  paletteHidden?: boolean;

  /** OAuth scopes this component needs at runtime (`requiredScopes ⊆ grantedScopes`
   *  check in the runner). Surfaced on the manifest so svc can compute per-vendor
   *  scope supersets (Google OAuth consent) from pure metadata instead of importing
   *  component classes (F4 metadata/implementation split). */
  requiredScopes?: string[];

  /** True when invoking this component mutates external state (creates/updates/
   *  deletes). Surfaced as a write badge when the component is exposed as an
   *  agent tool. Manifest emits `mutating: c.mutating ?? true` (fail-safe: an
   *  unmarked action is treated as a write). Spec: 2026-06-06-connector-toolset-bridge-design.md §6 */
  mutating?: boolean;

  /** When the step only reads. Absent: it may change something. Unlike `mutating`, which is true for most
   *  components that only read, it comes from what the component declares for repeats, so it can be relied on. */
  readsOnly?: ReadsOnlyDTO;

  /** False when this action component must NOT be auto-exposed as an agent tool
   *  (streaming components, tool/connection emitters, auth-handle producers).
   *  Computed at manifest build time from shape + an explicit `static toolEligible`
   *  opt-out. Spec: 2026-06-06-connector-toolset-bridge-design.md §4.1 */
  toolEligible?: boolean;

  /** True for trigger components that provision a Vault-backed signing secret
   *  on flow save (webhook signature verification). Drives the canvas reveal
   *  block and svc's connector-webhook provisioning set. Absent ⇒ no signing
   *  secret. Spec: 2026-06-28-connector-webhook-signing-secret-reveal-design.md */
  webhookSignature?: boolean;

  /** Component-shipped sample output payloads used by the field picker and Assist.
   *  Authoring aid only — never used for runtime validation.
   *  Spec: 2026-07-25-component-settings-icon-and-sample-data-design.md §3.1 */
  sampleOutputs?: ComponentOutputSampleDTO[];

  /** Whether users may attach their own vertex samples. Absent ⇒ USER_ALLOWED. */
  samplePolicy?: SamplePolicyENUM;
}
