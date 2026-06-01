import type { AssistStreamEvent } from '../../src/assist/assist-stream-event.dto.js';

describe('AssistStreamEvent', () => {
  it('accepts a warning variant with code + message', () => {
    const ev: AssistStreamEvent = { type: 'warning', messageId: 'm1', code: 'BUDGET_WARNING', message: 'Approaching cap' };
    expect(ev.type).toBe('warning');
  });
});
