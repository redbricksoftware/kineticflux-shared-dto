import { McpServer } from '../src/mcp-server/mcpServer.entity.js';
import { McpServerModeENUM } from '../src/shared/enums/mcpServer.enum.js';
import { MCP_SERVER_SLUG_REGEX, MCP_SERVER_RESERVED_SLUGS } from '../src/mcp-server/mcpServer.constants.js';

describe('McpServer entity', () => {
  it('constructs with mode enum', () => {
    const s = new McpServer();
    s.mode = McpServerModeENUM.SELECTED;
    expect(s.mode).toBe('SELECTED');
  });
  it('slug regex accepts kebab, rejects bad', () => {
    expect(MCP_SERVER_SLUG_REGEX.test('hr-tools')).toBe(true);
    expect(MCP_SERVER_SLUG_REGEX.test('a')).toBe(false);          // min 2 chars
    expect(MCP_SERVER_SLUG_REGEX.test('Has-Caps')).toBe(false);
    expect(MCP_SERVER_SLUG_REGEX.test('1starts-digit')).toBe(false);
  });
  it('reserved slugs include internal/admin/api', () => {
    expect(MCP_SERVER_RESERVED_SLUGS).toEqual(expect.arrayContaining(['internal', 'admin', 'api']));
  });
});
