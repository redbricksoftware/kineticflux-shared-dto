import { isLeftEmpty } from './shared.js';
/** The default of version 1. The router that version 2 calls does not offer it for chat. */
const V1_MODEL = 'google/gemma-2-2b-it';
export const generate2 = ({ values, wired }) => {
    // There is no such setting for chat: the answer never has the prompt in front.
    const { returnFullText: _gone, ...rest } = values;
    // The editor does not store a default, so an empty field is that model too.
    const isEmpty = isLeftEmpty(values, wired, 'model');
    return {
        values: rest,
        notes: isEmpty || rest.model === V1_MODEL
            ? [{
                    kind: 'decide', input: 'model', about: isEmpty ? 'missing' : 'value', proposed: 'Qwen/Qwen3-4B-Instruct-2507',
                    reason: 'Hugging Face no longer offers this model for text. Choose a model for chat.',
                }]
            : [],
    };
};
