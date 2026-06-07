import {
  ChannelKindENUM, ConversationRoleENUM, PrincipalTypeENUM, SessionKeyStrategyENUM,
} from '../../src/shared/enums/conversation.enum.js';

describe('conversation enums', () => {
  it('uses UPPERCASE string keys equal to values', () => {
    expect(ChannelKindENUM.SLACK).toBe('SLACK');
    expect(ConversationRoleENUM.ASSISTANT).toBe('ASSISTANT');
    expect(PrincipalTypeENUM.SLACK_USER).toBe('SLACK_USER');
    expect(SessionKeyStrategyENUM.THREAD).toBe('THREAD');
  });
  it('enumerates the v1 channel kinds', () => {
    expect(Object.values(ChannelKindENUM)).toEqual(['SLACK', 'DISCORD', 'TELEGRAM', 'HTTP']);
  });
});
