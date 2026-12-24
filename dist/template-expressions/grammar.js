/**
 * The text of a path, as parseTemplate reads it after the node: `body['content-type'][0]`.
 * Behind a node it needs a dot unless it begins with a bracket. (shared-dto-017-02)
 */
export function formatPathSteps(steps) {
    return steps.map(formatPathStep).join('').replace(/^\./, '');
}
/** `.name`, `['any other name']` or `[0]`. */
export function formatPathStep(step) {
    if (step.kind === 'index')
        return `[${step.index}]`;
    return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(step.name) ? `.${step.name}` : `['${step.name.replace(/['\\]/g, '\\$&')}']`;
}
