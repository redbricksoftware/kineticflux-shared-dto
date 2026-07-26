import { validate } from 'class-validator';
import { plainToInstance, type ClassConstructor } from 'class-transformer';
import { CreateMcpServerDTO } from '../../src/mcp-server/dto/createMcpServer.dto.js';
import { UpdateMcpServerDTO } from '../../src/mcp-server/dto/updateMcpServer.dto.js';
import { UpsertMcpServerFlowDTO } from '../../src/mcp-server/dto/upsertMcpServerFlow.dto.js';
import { MCP_DESCRIPTION_MAX_LENGTH } from '../../src/mcp-server/mcpServer.constants.js';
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

// The description fields become part of the tool schema served to EXTERNAL MCP
// clients, so an unbounded value is both storage bloat and unbounded text landing
// in a third party's LLM context. 1000 matches `Flow.description` — the value
// `toolDescription` overrides — so an override can never outgrow its default.
describe('MCP description length caps', () => {
  const atCap = 'd'.repeat(MCP_DESCRIPTION_MAX_LENGTH);
  const overCap = 'd'.repeat(MCP_DESCRIPTION_MAX_LENGTH + 1);

  it('pins the cap to the Flow.description default it overrides', () => {
    expect(MCP_DESCRIPTION_MAX_LENGTH).toBe(1000);
  });

  it('CreateMcpServerDTO.description accepts at the cap and rejects past it', async () => {
    expect(await errs(CreateMcpServerDTO, { name: 'x', description: atCap })).toHaveLength(0);
    expect(await errs(CreateMcpServerDTO, { name: 'x', description: overCap })).not.toHaveLength(0);
  });

  it('UpdateMcpServerDTO.description accepts at the cap, rejects past it, and still allows explicit null', async () => {
    expect(await errs(UpdateMcpServerDTO, { description: atCap })).toHaveLength(0);
    expect(await errs(UpdateMcpServerDTO, { description: overCap })).not.toHaveLength(0);
    expect(await errs(UpdateMcpServerDTO, { description: null })).toHaveLength(0);
  });

  it('UpsertMcpServerFlowDTO.toolDescription accepts at the cap, rejects past it, and still allows explicit null', async () => {
    const kind = McpServerFlowKindENUM.INCLUDE;
    expect(await errs(UpsertMcpServerFlowDTO, { kind, toolDescription: atCap })).toHaveLength(0);
    expect(await errs(UpsertMcpServerFlowDTO, { kind, toolDescription: overCap })).not.toHaveLength(0);
    expect(await errs(UpsertMcpServerFlowDTO, { kind, toolDescription: null })).toHaveLength(0);
  });
});
