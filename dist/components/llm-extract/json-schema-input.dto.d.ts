import type { CommonInputFields } from '../component.dto.js';
import { InputTypeENUM } from '../../shared/enums/inputType.enum.js';
/**
 * Input variant for components that take a user-authored JSON Schema as
 * configuration. The web form-renderer dispatches on this variant to render
 * a visual schema builder with a raw-JSON tab. The runtime value persisted
 * on the vertex for this input is a plain JSON Schema object (draft-07+).
 */
export interface JsonSchemaInputDTO extends CommonInputFields {
    type: InputTypeENUM.JSON_SCHEMA;
    /** Persisted JSON Schema. May be empty {} for a fresh node. */
    value?: object;
}
