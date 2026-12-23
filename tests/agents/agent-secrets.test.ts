import 'reflect-metadata';
import { instanceToPlain, plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { getMetadataArgsStorage } from 'typeorm';
import { Agent } from '../../src/agents/agent.entity.js';
import { AgentSecretDelivery } from '../../src/agents/agentSecretDelivery.entity.js';
import { agentEnrolmentText, agentReplyContext, agentSigningText } from '../../src/agents/agentSecrets.js';
import { AgentEnrolRequestDto, AgentProofDto } from '../../src/agents/dto/agent-secrets.dto.js';
import { Organization } from '../../src/auth/organization.entity.js';
import { SecretAccessLog } from '../../src/secrets/secretAccessLog.entity.js';
import { SecretAccessActorTypeENUM } from '../../src/secrets/secretAccessLog.enum.js';
import { CreateSecretRefDTO, UpdateSecretRefDTO } from '../../src/secrets/secretRef.dto.js';
import { SecretRef } from '../../src/secrets/secretRef.entity.js';

const request = { agentId: 'agent-1', flowRunId: 'run-1', attempt: 2, nonce: 'n'.repeat(22), replyKey: 'k'.repeat(43) };
const column = (target: object, propertyName: string) => getMetadataArgsStorage().columns.find((c) => c.target === target && c.propertyName === propertyName)?.options;

describe('what the agent signs', () => {
  it('is fixed to the byte', () => {
    expect(agentSigningText(request)).toBe(`kf-agent-request-v1\nPOST\n/agent/runs/run-1/secrets\nagent-1\n2\n${'n'.repeat(22)}\n${'k'.repeat(43)}\n`);
    expect(agentReplyContext(request)).toBe(`kf-agent-reply-v1\n/agent/runs/run-1/secrets\nagent-1\n2\n${'n'.repeat(22)}\n`);
    expect(agentEnrolmentText('agent-1', 'code', 'key')).toBe('kf-agent-enrol-v1\nagent-1\ncode\nkey');
  });

  it.each([
    ['another agent', { agentId: 'agent-2' }],
    ['another run', { flowRunId: 'run-2' }],
    ['another attempt', { attempt: 3 }],
    ['another nonce', { nonce: 'm'.repeat(22) }],
    ['the credentials of a connection', { connectorInstanceId: 'c-1' }],
  ])('differs for %s, and so does what the reply is bound to', (_what, change) => {
    expect(agentSigningText({ ...request, ...change })).not.toBe(agentSigningText(request));
    expect(agentReplyContext({ ...request, ...change })).not.toBe(agentReplyContext(request));
  });

  it('differs for another reply key', () => {
    expect(agentSigningText({ ...request, replyKey: 'j'.repeat(43) })).not.toBe(agentSigningText(request));
  });
});

describe('AgentProofDto', () => {
  const good = { attempt: 1, nonce: 'n'.repeat(22), replyKey: 'k'.repeat(43), signature: 's'.repeat(86) };
  const errorsOf = (body: object) => validateSync(plainToInstance(AgentProofDto, body)).map((e) => e.property);

  it('takes a complete proof', () => expect(errorsOf(good)).toEqual([]));
  it.each([
    ['attempt', 0], ['attempt', '1'], ['attempt', 2 ** 31], ['nonce', 'short'], ['nonce', `${'n'.repeat(21)}\n`],
    ['replyKey', 'k'.repeat(44)], ['signature', undefined], ['signature', ['s'.repeat(86)]],
  ])('refuses %s %j', (field, value) => expect(errorsOf({ ...good, [field]: value })).toEqual([field]));
});

describe('AgentEnrolRequestDto', () => {
  it('refuses a code that is none', () => {
    const dto = plainToInstance(AgentEnrolRequestDto, { enrolmentCode: 'x', publicKey: 'k'.repeat(43), signature: 's'.repeat(86) });
    expect(validateSync(dto).map((e) => e.property)).toEqual(['enrolmentCode']);
  });
});

describe('columns', () => {
  it('never shows the key or the enrolment code of an agent', () => {
    const plain = instanceToPlain(Object.assign(new Agent(), { name: 'a', publicKey: 'k', enrolmentCodeHash: 'h' }));
    expect(plain).toEqual({ name: 'a' });
  });

  it('sends nothing to agents unless somebody turned it on', () => {
    expect(column(SecretRef, 'allowedOnAgents')).toMatchObject({ type: 'boolean', default: false });
    expect(column(Organization, 'agentSecretsEnabled')).toMatchObject({ type: 'boolean', default: false });
  });

  it('says in the log which agent got a secret, and for which run', () => {
    expect(SecretAccessActorTypeENUM.AGENT).toBe('AGENT');
    expect(column(SecretAccessLog, 'flowRunId')).toMatchObject({ type: 'uuid', nullable: true });
  });

  it('takes a nonce once per run', () => {
    const keys = getMetadataArgsStorage().columns.filter((c) => c.target === AgentSecretDelivery && c.options.primary).map((c) => c.propertyName);
    expect(keys).toEqual(['flowRunId', 'nonce']);
  });
});

describe('allowedOnAgents in the requests', () => {
  it('may be left out', () => {
    expect(validateSync(plainToInstance(UpdateSecretRefDTO, {}))).toEqual([]);
  });
  it.each([CreateSecretRefDTO, UpdateSecretRefDTO])('must be true or false', (Dto) => {
    const errors = validateSync(plainToInstance(Dto as new () => object, { name: 'n', kind: 'API_KEY', value: 'v', allowedOnAgents: 'yes' }));
    expect(errors.map((e) => e.property)).toEqual(['allowedOnAgents']);
  });
});
