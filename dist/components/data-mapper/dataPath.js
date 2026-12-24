import { formatPathStep } from '../../template-expressions/grammar.js';
/**
 * The paths of the data mapper, for the editor, the save check and the runner alike:
 *
 *   $                          the whole record
 *   $.address.street           fields whose name is an identifier
 *   $['first-name']['it\'s']   any other name, always in single quotes; only `\` and `'` are escaped
 *   $.items[0]                 an element of an array
 *
 * A name with a brace has no path: `{{…}}` in a prompt or template could not hold it.
 * __proto__, constructor and prototype are refused in both forms: they lead to Object.prototype.
 * (shared-dto-003-03)
 */
const FORBIDDEN = '(?:__proto__|constructor|prototype)';
const QUOTED = String.raw `(?:[^'\\{}]|\\['\\])*`;
const NAME = '[A-Za-z_$][A-Za-z0-9_$]*';
/** One step below `$`. The index has at most 6 digits, see field-mapping.dto.ts. */
export const DATA_PATH_SEGMENT = String.raw `(?:\.(?!${FORBIDDEN}(?![A-Za-z0-9_$]))${NAME}|\['(?!${FORBIDDEN}')${QUOTED}'\]|\[\d{1,6}\])`;
const STEP = new RegExp(String.raw `\.(${NAME})|\['(${QUOTED})'\]|\[(\d+)\]`, 'y');
const IS_FORBIDDEN = new RegExp(`^${FORBIDDEN}$`);
/** The steps of a path. Throws an error that says what cannot be read. */
export function parseDataPath(path) {
    if (!path.startsWith('$'))
        throw new Error(`path must start with $: ${path}`);
    const steps = [];
    STEP.lastIndex = 1;
    for (let at = 1; at < path.length; at = STEP.lastIndex) {
        const step = STEP.exec(path);
        if (!step)
            throw new Error(`unparseable segment near '${path.slice(at)}' in path '${path}'`);
        const [, plain, quoted, index] = step;
        if (index !== undefined) {
            steps.push({ kind: 'index', index: Number(index) });
            continue;
        }
        const name = plain ?? quoted.replace(/\\(.)/g, '$1');
        if (IS_FORBIDDEN.test(name))
            throw new Error(`forbidden segment '${name}' in path '${path}'`);
        steps.push({ kind: 'prop', name });
    }
    return steps;
}
/** The path of the steps, or null when one of the names has none. */
export function formatDataPath(steps) {
    if (steps.some((step) => step.kind === 'prop' && (/[{}]/.test(step.name) || IS_FORBIDDEN.test(step.name))))
        return null;
    return `$${steps.map(formatPathStep).join('')}`;
}
