/**
 * The events of ADP by the names on the canvas. The codes are those of the event notifications in
 * https://github.com/adpllc/marketplace-sample-payloads. Without imports, for `_eventFilters.ts`.
 */
export const EVENT_TYPE_MAP: Record<string, string[]> = {
  'New Hire': ['worker.hire', 'worker.hire.eventNotify', 'worker.hire.eventNotify.subscribe'],
  Rehire: ['worker.rehire', 'worker.rehire.eventNotify', 'worker.rehire.eventNotify.subscribe'],
  Retirement: [
    'worker.workAssignment.retire',
    'worker.workAssignment.retire.eventNotify',
    'worker.workAssignment.retire.eventNotify.subscribe',
  ],
  Leave: ['worker.onLeave', 'worker.onLeave.eventNotify', 'worker.onLeave.eventNotify.subscribe'],
  'Hire Date Change': [
    'worker.workerOriginalHireDate.change',
    'worker.workerOriginalHireDate.change.eventNotify',
    'worker.workerOriginalHireDate.change.eventNotify.subscribe',
    // RUN leaves the first word out.
    'worker-original-hire-date.change',
  ],
  Termination: ['worker.terminate', 'worker.terminate.eventNotify', 'worker.terminate.eventNotify.subscribe'],
  // Of ADP Vantage HCM.
  'Work Assignment Termination': [
    'worker.workAssignment.terminate',
    'worker.workAssignment.terminate.eventNotify',
    'worker.workAssignment.terminate.eventNotify.subscribe',
  ],
  'Leave Request': ['worker.leave.absence.request', 'worker.leave.absence.request.eventNotify', 'worker.leave.absence.request.eventNotify.subscribe'],
  'Leave Return Request': ['worker.leave.return.request', 'worker.leave.return.request.eventNotify', 'worker.leave.return.request.eventNotify.subscribe'],
  Deceased: ['worker.deceased', 'worker.deceased.eventNotify', 'worker.deceased.eventNotify.subscribe'],
};

/** ADP also writes `worker.on-leave` for `worker.onLeave`. (runner-212-03) */
const plain = (id: string): string => id.replaceAll('-', '').toLowerCase();

export function friendlyNameForAdpId(adpEventId: string): string | null {
  if (!adpEventId) return null;
  const name = plain(adpEventId);
  for (const [friendly, ids] of Object.entries(EVENT_TYPE_MAP)) {
    if (ids.some((id) => plain(id) === name)) return friendly;
  }
  return null;
}

export function firstEvent(payload: unknown): Record<string, unknown> {
  if (!payload || typeof payload !== 'object') return {};
  // A webhook set up in ADP API Central has them in `message`. (runner-212-03)
  const { events: own, message } = payload as { events?: unknown; message?: { events?: unknown } | null };
  const events = own ?? message?.events;
  if (!Array.isArray(events) || events.length === 0) return {};
  return typeof events[0] === 'object' && events[0] ? (events[0] as Record<string, unknown>) : {};
}

export function extractEventId(payload: unknown): string {
  const event = firstEvent(payload);
  const code = (event.eventNameCode ?? {}) as Record<string, unknown>;
  const value = code.codeValue;
  return typeof value === 'string' ? value : '';
}

/** The name on the canvas of an event, or null for one that the canvas does not offer. */
export function adpEventName(payload: unknown): string | null {
  return friendlyNameForAdpId(extractEventId(payload));
}
