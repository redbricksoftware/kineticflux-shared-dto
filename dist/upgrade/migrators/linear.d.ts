import type { Migrator } from '../types.js';
/** What the library of Linear has as `_state: { id }`, which was read as it is, by the kind of object. */
declare const RELATED: {
    readonly issue: readonly ['asksExternalUserRequester', 'asksRequester', 'assignee', 'creator', 'cycle', 'delegate', 'externalUserCreator', 'favorite', 'lastAppliedTemplate', 'parent', 'project', 'projectMilestone', 'recurringIssueTemplate', 'snoozedBy', 'sourceComment', 'state', 'team'];
    readonly team: readonly ['activeCycle', 'defaultIssueState', 'defaultProjectTemplate', 'draftWorkflowState', 'integrationsSettings', 'markedAsDuplicateWorkflowState', 'mergeWorkflowState', 'mergeableWorkflowState', 'parent', 'reviewWorkflowState', 'startWorkflowState', 'triageIssueState', 'triageResponsibility', 'viewerMembership'];
    readonly comment: readonly ['agentSession', 'externalUser', 'onBehalfOf', 'resolvingUser', 'user'];
};
/** `issue._state.id` is `issue.stateId` now; null: in each object of a list. */
export declare const relatedIds: (kind: keyof typeof RELATED, ...place: readonly (string | null)[]) => Migrator;
export {};
