import type { Migrator } from '../types.js';
import { isLeftEmpty, keepDefault } from './shared.js';

/** What Google does without the field: nobody is to get mail only because we changed the step. (D71) */
export const calendarCreateEvent3 = keepDefault('sendUpdates', 'externalOnly', 'As before, only guests who do not use Google Calendar get an invitation by email.');

/** Version 1 let Google Sheets read each text as if a person had typed it, unless the author said otherwise. */
export const sheetsWrite2: Migrator = ({ values, wired }) => ({
  values: { ...values },
  notes: isLeftEmpty(values, wired, 'valueInputOption')
    ? [{
        kind: 'decide', input: 'valueInputOption', about: 'missing', proposed: 'RAW',
        reason:
          'Until now Google Sheets read what this step writes as if a person had typed it. RAW writes every text as it is: "=A1+B1" stays text, and so does a date. ' +
          'USER_ENTERED goes on as before: formulas are calculated, and dates and numbers are recognized. Choose it only if all values come from you: ' +
          'a formula in data from outside, such as a form or a message, can read other cells and send them to a stranger.',
      }]
    : [],
});
