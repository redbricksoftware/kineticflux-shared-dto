import type { Migrator, MigratorNote } from '../types.js';
import { isLeftEmpty, keepDefault } from './shared.js';

/** Version 1 made numbers of cells that look like one, unless the author switched it off. */
export const csvParser2 = keepDefault('dynamicTyping', true, 'Stays on for this step, as it was the default when the step was made.');

export const delay2: Migrator = ({ values }) => ({ values: { ...values }, renamedOutputs: { data: 'passthrough' } });

const V1_SIGN_IN = [
  'authType', 'authBearerToken', 'authBasicUsername', 'authBasicPassword', 'authApiKeyHeader', 'authApiKeyValue',
  'authOAuth2ClientId', 'authOAuth2ClientSecret', 'authOAuth2TokenUrl', 'authOAuth2Scopes',
] as const;

/** The sign-in moved from fields of the step into a connection. */
export const httpRequest2: Migrator = ({ values, wired }) => {
  const next = { ...values };
  for (const name of V1_SIGN_IN) delete next[name];
  const notes: MigratorNote[] = [];
  // A step that has a connection was updated by hand; the old fields were only left over.
  if (isLeftEmpty(values, wired, 'connectorInstanceId')) {
    const hadSignIn = V1_SIGN_IN.some((name) => name !== 'authType' && values[name] !== undefined && values[name] !== null && values[name] !== '');
    notes.push({
      kind: 'decide', input: 'connectorInstanceId', about: 'missing',
      reason: hadSignIn
        ? 'The sign-in of this step is kept in a connection now. Choose or create one with the same sign-in; the old fields are removed from the step.'
        : 'The step needs a connection now. Choose one that does not sign in.',
    });
  }
  return { values: next, notes };
};
