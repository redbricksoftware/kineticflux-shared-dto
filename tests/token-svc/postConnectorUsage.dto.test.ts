import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { PostConnectorUsageDTO } from '../../src/token-svc/postConnectorUsage.dto.js';

describe('PostConnectorUsageDTO', () => {
  it('accepts a fully-populated body', async () => {
    const dto = plainToInstance(PostConnectorUsageDTO, {
      orgId: '550e8400-e29b-41d4-a716-446655440000',
      connectorSlug: 'slack',
      method: 'POST',
      endpoint: '/conversations.list',
      statusCode: 200,
      occurredAt: '2026-05-24T12:00:00.000Z',
      flowRunId: '550e8400-e29b-41d4-a716-446655440001',
      vertexId: 'v-1',
      idempotencyKey: 'run1:v-1:0',
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('accepts minimal body (optional fields omitted)', async () => {
    const dto = plainToInstance(PostConnectorUsageDTO, {
      orgId: '550e8400-e29b-41d4-a716-446655440000',
      connectorSlug: 'stripe',
      method: 'GET',
      endpoint: '/v1/charges',
      statusCode: 200,
      occurredAt: '2026-05-24T12:00:00.000Z',
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('rejects missing required fields', async () => {
    const dto = plainToInstance(PostConnectorUsageDTO, {});
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    const props = errors.map((e) => e.property);
    expect(props).toContain('orgId');
    expect(props).toContain('connectorSlug');
    expect(props).toContain('method');
    expect(props).toContain('endpoint');
    expect(props).toContain('statusCode');
    expect(props).toContain('occurredAt');
  });

  it('rejects non-UUID orgId', async () => {
    const dto = plainToInstance(PostConnectorUsageDTO, {
      orgId: 'not-a-uuid',
      connectorSlug: 'slack',
      method: 'GET',
      endpoint: '/test',
      statusCode: 200,
      occurredAt: '2026-05-24T12:00:00.000Z',
    });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'orgId')).toBe(true);
  });
});
