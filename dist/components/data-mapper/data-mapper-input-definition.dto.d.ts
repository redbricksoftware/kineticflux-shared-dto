import type { CommonInputFields } from '../component.dto.js';
import { InputTypeENUM } from '../../shared/enums/inputType.enum.js';
/**
 * Input variant for the Data Mapper component's saved configuration.
 *
 * The web form-renderer dispatches on this variant to render an "Open Mapper"
 * button which opens the Data Mapper modal. The runtime value persisted on the
 * vertex for this input is a full `DataMapperConfigDTO` (schemas + per-field
 * mapping rules), NOT a primitive scalar like the other input variants.
 */
export interface DataMapperConfigInputDTO extends CommonInputFields {
    type: InputTypeENUM.DATA_MAPPER_CONFIG;
}
