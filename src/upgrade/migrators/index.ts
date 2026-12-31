import type { Migrator, MigratorRegistry, UnstampedDefaults } from '../types.js';
import { createProduct2 } from './bigcommerce.js';
import { byProvider, intoConnection } from './connections.js';
import { csvParser2, delay2, httpRequest2 } from './core.js';
import { calendarCreateEvent3, sheetsWrite2 } from './google.js';
import { generate2 } from './huggingface.js';
import { llm2, llm3, llm9 } from './llm.js';
import {
  apiPoller7, askAbove, askLongList, deleteVectors2, inOrder, insertRows2, listItem3, listOnedrive2, lowerTo, sendEnvelope2, snowflakeQuery3, textToSpeech3, updateRecord2,
} from './limits.js';
import { relatedIds } from './linear.js';
import { logger2, templateRender2 } from './ownBraces.js';
import { keepDefault, numbersToText, without, withoutFirstPage } from './shared.js';
import { adpApiRequest4 } from './adp.js';
import { adpTrigger4, eventTypeToList, githubEvents3, slackEvents3, zendeskEvents3 } from './triggers.js';

const toText = (...names: string[]): Migrator => ({ values }) => ({ values: numbersToText(values, names) });

/** The new field takes text: names with commas between them, or a JSON list when a name has a comma itself. */
const tagsToList: Migrator = ({ values }) => {
  const { tags } = values;
  const isPlain = Array.isArray(tags) && tags.every((tag) => typeof tag === 'string' && !/^\s*\[|,/.test(tag));
  return {
    values: { ...values, ...(Array.isArray(tags) ? { tags: tags.length === 0 ? undefined : isPlain ? tags.join(', ') : JSON.stringify(tags) } : {}) },
    renamedInputs: { tags: 'tagList' },
  };
};

/** Coupa did not know the name of the limit, and gave the number of its default. */
const coupaLimit = lowerTo('limit', 50, 'A higher limit had no effect. 50 is the most that Coupa gives at a time.');
const askFileSize = askAbove('maxSizeMb', 50, 'A file can have 50 MB at most now.');

const httpConnection2 = intoConnection(['authHeader'], () => 'httpConnection');

/** The file came as text or bytes. */
const slackUpload2: Migrator = ({ values, wired }) => ({
  values: { ...values },
  notes: wired.has('file')
    ? [{ kind: 'decide', input: 'file', about: 'wire', reason: 'File takes a file from another step now, not text or bytes. Check that the wire brings a file, for example from a download step.' }]
    : [],
});

/**
 * All migrators, by componentId and version. Each needs a changelog entry with `upgrade` `auto` or
 * `decide` (scripts/check-component-changelog.ts) and a saved graph in tests/upgrade/savedGraphs.ts.
 * Nothing here may import a component: svc loads this without the packages of the vendors.
 */
export const MIGRATORS: MigratorRegistry = {
  'adp.adp_api_request': { 4: adpApiRequest4 },
  'adp.adp_trigger': { 2: without('api_key'), 4: adpTrigger4 },
  'bigcommerce.create_product': { 2: createProduct2 },
  'chartmogul.chartmogul_list_customers': { 2: withoutFirstPage('page', 1) },
  'constantcontact.constantcontact_list_campaigns': { 2: ({ values }) => ({ values: { ...values }, renamedOutputs: { totalCount: 'count' } }) },
  'core.api-poller': { 2: httpConnection2, 7: apiPoller7 },
  'core.csv-parser': { 2: csvParser2 },
  'core.database-query': { 2: intoConnection(['connectionString'], byProvider('provider', 'postgres', { postgres: 'postgresConnection', mysql: 'mysqlConnection', mssql: 'mssqlConnection' })) },
  'core.delay': { 2: delay2 },
  'core.discord-message': { 2: intoConnection(['webhookUrl'], () => 'discordConnection') },
  'core.embedding': { 2: intoConnection(['apiKey', 'baseUrl'], byProvider('provider', 'openai', { openai: 'openaiCredential', cohere: 'cohereCredential', ollama: 'ollamaConnection' })) },
  'core.file-download': { 2: httpConnection2, 3: askFileSize },
  'core.file-upload': { 2: httpConnection2, 3: askFileSize },
  'core.logger': { 2: logger2 },
  // The error of an item was its message.
  'core.loop': { 2: ({ values }) => ({ values: { ...values }, movedPaths: [{ from: ['done', 'errors', null, 'error'], to: ['done', 'errors', null, 'error', 'message'], exact: true }] }) },
  'core.rag': {
    2: intoConnection(['embeddingApiKey', 'embeddingBaseUrl'], byProvider('embeddingProvider', 'openai', {
      openai: 'embeddingOpenaiCredential', cohere: 'embeddingCohereCredential', ollama: 'embeddingOllamaConnection',
    })),
    3: intoConnection(['connectionString'], byProvider('vectorProvider', 'in-memory', { pgvector: 'vectorStorePostgresConnection' })),
  },
  'core.sms-send': { 2: intoConnection(['accountSid', 'authToken'], () => 'twilioCredential') },
  'core.speech-to-text': { 2: intoConnection(['apiKey'], byProvider('provider', 'openai', { openai: 'openaiCredential', deepgram: 'deepgramCredential' })) },
  'core.template-render': { 2: templateRender2 },
  'core.text-to-speech': { 2: intoConnection(['apiKey'], byProvider('provider', 'openai', { openai: 'openaiCredential', elevenlabs: 'elevenlabsCredential' })), 3: textToSpeech3 },
  'core.vector-search': {
    2: inOrder(
      intoConnection(['connectionString'], byProvider('provider', 'in-memory', { pgvector: 'postgresConnection' })),
      askLongList('documents', 1000, 'The step takes 1,000 documents at most now. Use a loop for more.'),
    ),
  },
  'coupa.coupa-list-invoices': { 2: coupaLimit },
  'coupa.coupa-list-purchase-orders': { 2: coupaLimit },
  'coupa.coupa-list-suppliers': { 2: coupaLimit },
  'datadog.datadog_create_event': { 2: tagsToList },
  'datadog.datadog_post_metric': { 2: tagsToList },
  'docusign.docusign_send_envelope': { 2: sendEnvelope2 },
  'eventbrite.eventbrite_list_attendees': { 2: withoutFirstPage('page', 1) },
  'kineticflux.http_request': { 2: httpRequest2 },
  'kineticflux.llm': { 2: llm2, 3: llm3, 9: llm9 },
  'github.github_webhook_trigger': { 2: eventTypeToList, 3: githubEvents3 },
  // Google refused each request that had it.
  'google.gads_search': { 3: without('pageSize') },
  'google.gcal_create_event': { 3: calendarCreateEvent3 },
  'google.gsheets_append_values': { 2: sheetsWrite2 },
  'google.gsheets_update_values': { 2: sheetsWrite2 },
  'greenhouse.greenhouse_list_candidates': { 2: withoutFirstPage('page', 1) },
  'helpscout.helpscout_list_customers': { 3: withoutFirstPage('page', 1) },
  'hubspot.hubspot_create_deal': { 2: toText('amount') },
  'huggingface.huggingface_generate': { 2: generate2 },
  'linear.linear-add-comment': { 3: relatedIds('comment', 'comment') },
  'linear.linear-create-issue': { 3: relatedIds('issue', 'issue') },
  'linear.linear-get-issue': { 3: relatedIds('issue', 'issue') },
  'linear.linear-list-issues': { 3: relatedIds('issue', 'issues', null) },
  'linear.linear-list-teams': { 3: relatedIds('team', 'teams', null) },
  'linear.linear-update-issue': { 4: relatedIds('issue', 'issue') },
  'm365.m365-create-sharepoint-list-item': { 3: listItem3 },
  'm365.m365-list-onedrive-items': { 2: listOnedrive2 },
  'mailchimp.mailchimp_add_subscriber': { 3: tagsToList },
  'orderful.orderful_list_connections': { 2: inOrder(withoutFirstPage('offset', 0), lowerTo('limit', 100, 'The step did not work with any limit. 100 is the highest one.')) },
  // Limit had no effect.
  'orderful.orderful_list_transactions': { 2: (step) => withoutFirstPage('offset', 0)({ ...step, values: without('limit')(step).values }) },
  'ortto.ortto_list_activities': { 2: lowerTo('limit', 40, 'The step did not work with any limit. 40 is the highest one.') },
  // One capture by its ID, in place of a list.
  'paypal.paypal-list-captures': { 2: without('count') },
  'pipedrive.pipedrive_create_deal': { 4: toText('value') },
  'qdrant.qdrant_delete_vectors': { 2: deleteVectors2 },
  'quickbase.quickbase_update_record': { 2: updateRecord2 },
  // The messages are always confirmed, after they were read.
  'rabbitmq.rabbitmq-get-messages': { 2: without('noAck') },
  'redis-streams.redis-stream-read': { 3: askAbove('count', 10_000, 'At most 10,000 entries of each stream come at once now. To read on, use the last ID of the result as Last ID.') },
  'shipstation.shipstation_get_rates': { 2: toText('weightValue') },
  'slack.slack_events_trigger': { 2: without('signingSecret'), 3: slackEvents3 },
  'slack.slack_upload_file': { 2: slackUpload2 },
  'snowflake.snowflake-insert-rows': { 2: insertRows2, 3: askLongList('rows', 100_000, 'The step takes 100,000 rows at most now. Use Copy Into or a loop for more.') },
  'snowflake.snowflake-query': {
    2: inOrder(
      keepDefault('maxRows', 100_000, 'The step had no limit. This is the highest one; new steps stop at 10,000 rows.'),
      askAbove('maxRows', 100_000, 'The step gives 100,000 rows at most now.'),
    ),
    3: snowflakeQuery3,
  },
  'zendesk.zendesk_events_trigger': { 2: eventTypeToList, 3: zendeskEvents3 },
  'zuora.zuora_list_invoices': { 2: withoutFirstPage('page', 1) },
};

/**
 * What an empty field of a step without a version stands for, where the live default is another one.
 * Nobody knows how old such a step is, so it is not moved, but a run fills in the defaults: without
 * this, a new default would change what the step does and nobody would see it.
 */
export const UNSTAMPED_DEFAULTS: UnstampedDefaults = {
  'kineticflux.llm': { modelSource: 'KF_TIER' },
};
