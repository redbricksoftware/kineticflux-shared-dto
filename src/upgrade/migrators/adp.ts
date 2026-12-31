import type { Migrator } from '../types.js';

/** ADP documents neither path, so nobody can know which of its endpoints was meant. */
const GONE_ENDPOINTS: Readonly<Record<string, { reason: string; proposed?: string }>> = {
  Jobs: {
    reason: 'ADP does not document the address that Jobs called (/hr/v1/jobs). Select the endpoint that this step is to call. For ADP Workforce Now that is Jobs (Workforce Now).',
    proposed: 'Jobs (Workforce Now)',
  },
  Meta: {
    reason: 'ADP does not document the address that Meta called (/core/v1/meta). It describes each resource at the address of the resource with /meta. For that, select Other (custom path) and enter for example /hr/v2/workers/meta as Custom Path.',
  },
};

export const adpApiRequest4: Migrator = ({ values }) => {
  const gone = typeof values.endpoint === 'string' && Object.hasOwn(GONE_ENDPOINTS, values.endpoint) ? GONE_ENDPOINTS[values.endpoint] : undefined;
  return { values: { ...values }, notes: gone ? [{ kind: 'decide', input: 'endpoint', about: 'value', ...gone }] : [] };
};
