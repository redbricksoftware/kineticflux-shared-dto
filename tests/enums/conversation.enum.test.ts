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

  // The exact membership is the contract: the runner's chat-trigger config
  // schema, svc's chat ingress, and WebhookTriggerConfigDTO all validate
  // against these three values, and a value none of them can evaluate must
  // never re-enter the vocabulary. CUSTOM was such a value — see the enum's
  // own doc comment for why it can never be honoured by an ingress.
  it('carries exactly the three evaluable session-key strategies (no CUSTOM)', () => {
    expect(Object.values(SessionKeyStrategyENUM)).toEqual(['THREAD', 'CHANNEL', 'USER']);
    expect(Object.values(SessionKeyStrategyENUM)).not.toContain('CUSTOM');
  });
});
