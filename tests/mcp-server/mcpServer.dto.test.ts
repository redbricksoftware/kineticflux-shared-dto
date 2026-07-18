import { validate } from 'class-validator';
import { plainToInstance, type ClassConstructor } from 'class-transformer';
import { CreateMcpServerDTO } from '../../src/mcp-server/dto/createMcpServer.dto.js';
import { UpsertMcpServerFlowDTO } from '../../src/mcp-server/dto/upsertMcpServerFlow.dto.js';
import { McpServerFlowKindENUM } from '../../src/shared/enums/mcpServerFlow.enum.js';

async function errs(cls: ClassConstructor<object>, obj: unknown) {
  return validate(plainToInstance(cls, obj));
}

describe('CreateMcpServerDTO', () => {
  it('accepts a valid payload', async () => {
    expect(await errs(CreateMcpServerDTO, { name: 'Support Tools', slug: 'support-tools' })).toHaveLength(0);
  });
  it('rejects a reserved slug', async () => {
    expect(await errs(CreateMcpServerDTO, { name: 'x', slug: 'admin' })).not.toHaveLength(0);
  });
  it('rejects an out-of-pattern slug (uppercase)', async () => {
    expect(await errs(CreateMcpServerDTO, { name: 'x', slug: 'Bad_Slug' })).not.toHaveLength(0);
  });
  it('rejects syncTimeoutMs out of [1000,120000]', async () => {
    expect(await errs(CreateMcpServerDTO, { name: 'x', syncTimeoutMs: 500 })).not.toHaveLength(0);
    expect(await errs(CreateMcpServerDTO, { name: 'x', syncTimeoutMs: 200000 })).not.toHaveLength(0);
  });
});

describe('UpsertMcpServerFlowDTO', () => {
  it('rejects a non-slug toolName', async () => {
    expect(await errs(UpsertMcpServerFlowDTO, { kind: McpServerFlowKindENUM.INCLUDE, toolName: 'Get Worker' })).not.toHaveLength(0);
  });
  it('accepts INCLUDE with a valid toolName', async () => {
    expect(await errs(UpsertMcpServerFlowDTO, { kind: McpServerFlowKindENUM.INCLUDE, toolName: 'get_worker' })).toHaveLength(0);
  });
});
