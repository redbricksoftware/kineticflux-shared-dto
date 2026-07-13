import { getMetadataArgsStorage } from 'typeorm';
import { McpServerFlow } from '../../src/mcp-server/mcpServerFlow.entity.js';
import { McpServerFlowKindENUM } from '../../src/shared/enums/mcpServerFlow.enum.js';
import { PermissionENUM } from '../../src/shared/enums/permission.enum.js';
import { MCP_TOOL_NAME_REGEX, MCP_GET_RUN_RESULT_TOOL } from '../../src/mcp-server/mcpServerFlow.constants.js';

describe('McpServerFlow entity', () => {
  it('maps to the mcp_server_flows table', () => {
    const table = getMetadataArgsStorage().tables.find((t) => t.target === McpServerFlow);
    expect(table?.name).toBe('mcp_server_flows');
  });
  it('declares the expected columns', () => {
    const cols = getMetadataArgsStorage().columns.filter((c) => c.target === McpServerFlow).map((c) => c.propertyName);
    expect(cols).toEqual(expect.arrayContaining(['mcpServerFlowId', 'mcpServerId', 'flowId', 'kind', 'toolName', 'toolDescription', 'enabled', 'createdAt', 'updatedAt']));
  });
});

describe('MCP D enums + constants', () => {
  it('flow-kind enum', () => {
    expect(McpServerFlowKindENUM.INCLUDE).toBe('INCLUDE');
    expect(McpServerFlowKindENUM.EXCLUDE).toBe('EXCLUDE');
  });
  it('permission values', () => {
    expect(PermissionENUM.MCP_SERVER_READ).toBe('MCP_SERVER_READ');
    expect(PermissionENUM.MCP_SERVER_MANAGE).toBe('MCP_SERVER_MANAGE');
  });
  it('tool-name regex accepts slug and rejects leading digit/dash', () => {
    expect(MCP_TOOL_NAME_REGEX.test('get_worker')).toBe(true);
    expect(MCP_TOOL_NAME_REGEX.test('2fa')).toBe(false);
    expect(MCP_TOOL_NAME_REGEX.test('get-worker')).toBe(false);
    expect(MCP_GET_RUN_RESULT_TOOL).toBe('kf_get_run_result');
  });
});
