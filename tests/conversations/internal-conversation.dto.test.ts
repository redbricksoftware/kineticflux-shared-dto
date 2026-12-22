import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import {
  ConversationWindowRequestDTO, ConversationAppendRequestDTO, ConversationSummaryRequestDTO,
} from '../../src/conversations/internal-conversation.dto.js';
import { ConversationRoleENUM, ChannelKindENUM } from '../../src/shared/enums/conversation.enum.js';

function check<T extends object>(cls: new () => T, body: object): number {
  const dto = plainToInstance(cls, body, { excludeExtraneousValues: false });
  return validateSync(dto as object, { whitelist: true, forbidNonWhitelisted: true }).length;
}

describe('internal conversation DTOs', () => {
  it('accepts a valid append body', () => {
    expect(check(ConversationAppendRequestDTO, {
      sessionId: 'slack:T:C:1', flowId: '11111111-1111-4111-8111-111111111111',
      flowRunId: '22222222-2222-4222-8222-222222222222',
      channelKind: ChannelKindENUM.SLACK, channelRef: { channel: 'C', threadTs: '1' },
      messages: [{ role: ConversationRoleENUM.USER, text: 'hi' }],
    })).toBe(0);
  });
  it('rejects an unknown property on the window body', () => {
    expect(check(ConversationWindowRequestDTO, {
      sessionId: 's', flowId: '11111111-1111-4111-8111-111111111111', n: 20, order: 'ASC', bogus: true,
    })).toBeGreaterThan(0);
  });
  it('rejects a summary body without summarizedThroughSeq', () => {
    expect(check(ConversationSummaryRequestDTO, {
      conversationId: '33333333-3333-4333-8333-333333333333', summary: 'x',
    })).toBeGreaterThan(0);
  });
  it('rejects an append body with a malformed flowRunId', () => {
    expect(check(ConversationAppendRequestDTO, {
      sessionId: 'slack:T:C:1', flowId: '11111111-1111-4111-8111-111111111111',
      flowRunId: 'not-a-uuid',
      channelKind: ChannelKindENUM.SLACK, channelRef: { channel: 'C', threadTs: '1' },
      messages: [{ role: ConversationRoleENUM.USER, text: 'hi' }],
    })).toBeGreaterThan(0);
  });
  describe('afterSeq of the window body', () => {
    const body = {
      sessionId: 's', flowId: '11111111-1111-4111-8111-111111111111',
      flowRunId: '22222222-2222-4222-8222-222222222222', n: 20, order: 'ASC',
    };
    it.each([undefined, 0, 7])('accepts %p', (afterSeq) => {
      expect(check(ConversationWindowRequestDTO, { ...body, ...(afterSeq === undefined ? {} : { afterSeq }) })).toBe(0);
    });
    it.each([-1, 1.5, '3', Number.NaN])('rejects %p', (afterSeq) => {
      expect(check(ConversationWindowRequestDTO, { ...body, afterSeq })).toBeGreaterThan(0);
    });
    it('still accepts the 201 messages an older runner asks for', () => {
      expect(check(ConversationWindowRequestDTO, { ...body, n: 201 })).toBe(0);
    });
  });
});
