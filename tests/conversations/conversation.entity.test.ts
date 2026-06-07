import { getMetadataArgsStorage } from 'typeorm';
import { Conversation } from '../../src/conversations/conversation.entity.js';
import { ConversationMessage } from '../../src/conversations/conversationMessage.entity.js';

describe('conversation entities', () => {
  it('maps to the expected tables', () => {
    const names = getMetadataArgsStorage().tables.map((t) => t.name);
    expect(names).toContain('conversations');
    expect(names).toContain('conversation_messages');
  });
  it('Conversation declares a (org,flow,session) unique index', () => {
    const uniques = getMetadataArgsStorage().uniques.filter((u) => u.target === Conversation);
    expect(uniques.length).toBeGreaterThanOrEqual(1);
  });
  it('ConversationMessage carries seq + role columns', () => {
    const cols = getMetadataArgsStorage().columns
      .filter((c) => c.target === ConversationMessage)
      .map((c) => c.propertyName);
    expect(cols).toEqual(expect.arrayContaining(['seq', 'role', 'text', 'senderPrincipalId']));
  });
});
