import { RunPriorityTierENUM } from '../shared/enums/flowRun.enum.js';
import { AssistModeENUM } from '../shared/enums/assistMode.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
export declare class Organization {
    organizationId: string;
    name: string;
    slug: string;
    isActive: boolean;
    externalOrgId: string | null;
    runsMaxConcurrent: number;
    runsMinScheduleIntervalSeconds: number;
    runsPriorityTier: RunPriorityTierENUM;
    assistMode: AssistModeENUM;
    /**
     * Email addresses notified when any flow in this org fails.
     *
     * Effective recipient list for the future notifier is:
     *   uniqByLowercase([...org.flowFailureContacts, flow.flowFailureContact].filter(Boolean))
     *
     * Append-not-replace: a flow's per-flow contact augments this list; it does NOT silence it.
     * Email delivery itself is deferred (Phase 3 of the alerts spec).
     */
    flowFailureContacts: string[];
    standardFields: StandardFields;
}
