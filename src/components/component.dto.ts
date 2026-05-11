import { ComponentCategoryENUM } from '../shared/enums/componentCategory.enum';
import { ComponentKindENUM } from '../shared/enums/componentKind.enum';
import { InputTypeENUM } from '../shared/enums/inputType.enum';
import type { DataMapperConfigInputDTO } from './data-mapper/data-mapper-input-definition.dto';
import type { ComponentCostContractDTO } from '../cost/component-cost-contract.dto';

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

export interface StringInputDTO extends CommonInputFields {
  type: InputTypeENUM.STRING;
  value?: string;
  /** When true, the input renders without a left-edge handle dot. Used for
   *  connector-specific inputs where wiring upstream values doesn't apply
   *  (e.g. an Ollama base URL that must be a literal). Default false. */
  noHandle?: boolean;
}

export interface MultilineStringInputDTO extends CommonInputFields {
  type: InputTypeENUM.MULTILINE_STRING;
  value?: string;
  /** When true, the input renders without a left-edge handle dot. Used for
   *  connector-specific inputs where wiring upstream values doesn't apply
   *  (e.g. an Ollama base URL that must be a literal). Default false. */
  noHandle?: boolean;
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
  | DataMapperConfigInputDTO;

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
}
export type OutputDefinitionDTO = HandleOutputDTO | DataOutputDTO;

// ─── Manifest ────────────────────────────────────────────────────────────────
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
}
