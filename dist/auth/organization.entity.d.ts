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
     * SVC-SEC-094 — org policy: when true, a user's personal BYO Assist config is
     * ignored and every Assist turn resolves against the org (or platform) key.
     *
     * Assist resolution is user→org→platform by design, and that user-first
     * precedence is deliberate. The gap it left is that `assistMode = DISABLED`
     * was the ONLY org-level override: any FLOW_EDIT user could save a keyless
     * Ollama config pointing at a host of their choosing and it would win
     * unconditionally for any non-DISABLED org — routing that org's flow/graph
     * context to a user-controlled endpoint and off the org's model governance
     * and cost metering. The only remedy was to disable Assist for everyone.
     *
     * This flag is the missing middle: keep Assist on, force it onto the org's
     * own key. It lives on `Organization` rather than on `AssistOrgConfig`
     * (alongside `assistMode`, for the same reason) because the policy must be
     * expressible for orgs that have NO `assist_org_configs` row — that table's
     * `provider`/`modelId` are NOT NULL, so a PLATFORM_KEY org cannot hold one.
     *
     * Default false = today's behaviour, so the column needs no backfill.
     */
    assistDisallowUserByoKey: boolean;
    /** Whether saved secrets are sent to this organization's on-prem agents. Each secret must be allowed on agents too. */
    agentSecretsEnabled?: boolean;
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
