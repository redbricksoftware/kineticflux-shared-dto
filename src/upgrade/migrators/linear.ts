import type { Migrator } from '../types.js';

/** What the library of Linear has as `_state: { id }`, which was read as it is, by the kind of object. */
const RELATED = {
  issue: [
    'asksExternalUserRequester', 'asksRequester', 'assignee', 'creator', 'cycle', 'delegate', 'externalUserCreator', 'favorite', 'lastAppliedTemplate',
    'parent', 'project', 'projectMilestone', 'recurringIssueTemplate', 'snoozedBy', 'sourceComment', 'state', 'team',
  ],
  team: [
    'activeCycle', 'defaultIssueState', 'defaultProjectTemplate', 'draftWorkflowState', 'integrationsSettings', 'markedAsDuplicateWorkflowState', 'mergeWorkflowState',
    'mergeableWorkflowState', 'parent', 'reviewWorkflowState', 'startWorkflowState', 'triageIssueState', 'triageResponsibility', 'viewerMembership',
  ],
  comment: ['agentSession', 'externalUser', 'onBehalfOf', 'resolvingUser', 'user'],
} as const;

/** `issue._state.id` is `issue.stateId` now; null: in each object of a list. */
export const relatedIds = (kind: keyof typeof RELATED, ...place: readonly (string | null)[]): Migrator => ({ values }) => ({
  values: { ...values },
  movedPaths: RELATED[kind].map((name) => ({ from: [...place, `_${name}`, 'id'], to: [...place, `${name}Id`] })),
});
