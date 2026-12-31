import type { Migrator } from '../types.js';
import { byProvider, intoConnection } from './connections.js';
import { isLeftEmpty, keepDefault } from './shared.js';

/** Where a step keeps the connection to a provider of the customer's own. */
const CONNECTIONS: Readonly<Record<string, string>> = {
  'anthropic': 'anthropicCredential', 'openai': 'openaiCredential', 'gemini': 'geminiCredential', 'mistral': 'mistralCredential',
  'azure-openai': 'azureOpenaiCredential', 'aws-bedrock': 'bedrockCredential', 'vertex-ai': 'vertexAiCredential', 'perplexity': 'perplexityCredential',
  'groq': 'groqCredential', 'openrouter': 'openrouterCredential', 'ollama': 'ollamaConnection',
};
/** Of version 1. A key or an address is kept in a connection since version 2. */
const V1_SIGN_IN = ['apiKey', 'baseUrl'] as const;

/** The old fields stay until version 3, which reads from them that the step has a provider of its own. */
export const llm2: Migrator = (step) => {
  const { notes = [] } = intoConnection(V1_SIGN_IN, byProvider('provider', 'anthropic', CONNECTIONS))(step);
  return { values: { ...step.values }, notes };
};

/**
 * Version 3 has the models of Kinetic Flux beside those of the customer, and they are the default:
 * they cost credits, and the content goes to another account. Before, only the customer's own were there.
 * So a step that names none of its own is asked: version 1 could be published without a key or an address.
 */
export const llm3: Migrator = ({ values, wired }) => {
  const { apiKey: _key, baseUrl: _url, ...next } = values;
  if (!isLeftEmpty(values, wired, 'modelSource')) return { values: next };
  if ([...Object.values(CONNECTIONS), ...V1_SIGN_IN].some((name) => !isLeftEmpty(values, wired, name))) {
    return {
      values: { ...next, modelSource: 'BYO' },
      notes: [{ kind: 'changed', input: 'modelSource', text: 'The step goes on with your own provider, not with the managed models, which cost credits.' }],
    };
  }
  return {
    values: next,
    notes: [{
      kind: 'decide', input: 'modelSource', about: 'missing',
      reason: 'This step has no connection to a provider of your own. KF_TIER uses the managed models: they cost credits, and what the step sends goes to them. BYO uses your own provider; choose its connection as well.',
    }],
  };
};

const keepTier = keepDefault('modelSource', 'KF_TIER', 'The step goes on with a capability tier. New steps use your own provider.');

/**
 * New steps use a connection of the organization. One that was made while the tiers were the default used a tier,
 * but not one with an empty text here: a run fills in the default only for a field that is left out, and refused
 * that step. It is refused still, and does not begin to cost credits because of an update.
 */
export const llm9: Migrator = (step) => (step.values.modelSource === '' ? { values: { ...step.values } } : keepTier(step));
