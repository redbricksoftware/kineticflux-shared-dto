import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { TopFlowItemDTO, TopFlowsResponseDTO } from '../../src/cost/topFlows.dto.js';

describe('TopFlowItemDTO', () => {
  it('flowName=null is accepted', async () => {
    const item = plainToInstance(TopFlowItemDTO, {
      flowId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      flowName: null,
      totalCostCents: '300',
      runCount: '7',
    });
    const errors = await validate(item);
    expect(errors).toHaveLength(0);
  });

  it('rejects runCount that is a negative-decimal string', async () => {
    const item = plainToInstance(TopFlowItemDTO, {
      flowId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      flowName: 'My Flow',
      totalCostCents: '300',
      runCount: '-1.5',
    });
    const errors = await validate(item);
    expect(errors.some((e) => e.property === 'runCount')).toBe(true);
  });

  it('malformed flowId is rejected', async () => {
    const item = plainToInstance(TopFlowItemDTO, {
      flowId: 'not-a-uuid',
      flowName: 'My Flow',
      totalCostCents: '300',
      runCount: '7',
    });
    const errors = await validate(item);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('flowId');
  });
});

describe('TopFlowsResponseDTO', () => {
  it('limit=5 round-trips', async () => {
    const dto = plainToInstance(TopFlowsResponseDTO, {
      items: [
        {
          flowId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
          flowName: 'My Flow',
          totalCostCents: '300',
          runCount: '7',
        },
      ],
      from: '2026-05-01T00:00:00.000Z',
      to: '2026-05-31T23:59:59.999Z',
      limit: 5,
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.limit).toBe(5);
  });
});
