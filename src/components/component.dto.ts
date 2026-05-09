import { ComponentCategoryENUM } from '../shared/enums/componentCategory.enum';
import { ComponentKindENUM } from '../shared/enums/componentKind.enum';
import { InputTypeENUM } from '../shared/enums/inputType.enum';
import type { DataMapperConfigInputDTO } from './data-mapper/data-mapper-input-definition.dto';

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
}

export interface MultilineStringInputDTO extends CommonInputFields {
  type: InputTypeENUM.MULTILINE_STRING;
  value?: string;
}

export interface DropdownInputDTO extends CommonInputFields {
  type: InputTypeENUM.DROPDOWN;
  options: string[];
  value?: string;
  realTimeRefresh?: boolean; // re-render the form when the value changes
}

export interface MultiselectInputDTO extends CommonInputFields {
  type: InputTypeENUM.MULTISELECT;
  options: string[];
  value?: string[];
}

export interface BooleanInputDTO extends CommonInputFields {
  type: InputTypeENUM.BOOLEAN;
  value?: boolean;
}

export interface IntegerInputDTO extends CommonInputFields {
  type: InputTypeENUM.INTEGER;
  value?: number;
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
}
