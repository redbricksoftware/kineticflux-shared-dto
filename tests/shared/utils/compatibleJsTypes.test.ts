import { COMPATIBLE_JS_TYPES } from '../../../src/shared/utils/compatibleJsTypes.js';
import { InputTypeENUM } from '../../../src/shared/enums/inputType.enum.js';

describe('COMPATIBLE_JS_TYPES', () => {
  it('has exactly one entry per InputTypeENUM member (exhaustive)', () => {
    const enumValues = Object.values(InputTypeENUM);
    expect(Object.keys(COMPATIBLE_JS_TYPES).sort()).toEqual([...enumValues].sort());
  });

  // WEB-ARCH-002: these two were the ones that previously drifted out of web's
  // independently-maintained copy, silently nulling connector bindings and JSON
  // schemas during upgrade. Pin them explicitly so a future edit can't drop them
  // without a visible test failure.
  it('maps CONNECTOR_INSTANCE to string', () => {
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.CONNECTOR_INSTANCE]).toBe('string');
  });

  it('maps JSON_SCHEMA to object', () => {
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.JSON_SCHEMA]).toBe('object');
  });

  it('maps HANDLE to any (wildcard compatibility)', () => {
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.HANDLE]).toBe('any');
  });

  // A DATA literal is any JSON value. 'object' made an upgrade clear saved lists,
  // text, numbers, booleans and templates.
  it('maps DATA to any', () => {
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.DATA]).toBe('any');
  });

  it('maps the remaining scalar/collection types as expected', () => {
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.STRING]).toBe('string');
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.MULTILINE_STRING]).toBe('string');
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.SECRET]).toBe('string');
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.SECRET_FILE]).toBe('string');
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.DROPDOWN]).toBe('string');
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.TAB]).toBe('string');
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.INTEGER]).toBe('number');
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.BOOLEAN]).toBe('boolean');
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.MULTISELECT]).toBe('array');
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.TABLE]).toBe('array');
    expect(COMPATIBLE_JS_TYPES[InputTypeENUM.DATA_MAPPER_CONFIG]).toBe('object');
  });
});
