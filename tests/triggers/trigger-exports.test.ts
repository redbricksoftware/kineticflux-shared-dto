import {
  CreateTriggerDTO,
  DEFAULT_WEBHOOK_TRIGGER_CONFIG,
  SignatureStrategyENUM,
  Trigger,
  TriggerKindENUM,
  TriggerWithSecretDTO,
  UpdateTriggerDTO,
  WebhookDelivery,
  WebhookDeliveryResultENUM,
  WebhookTriggerConfigDTO,
} from '../../src/index';

describe('triggers barrel exports', () => {
  it('exposes the entity classes', () => {
    expect(Trigger).toBeDefined();
    expect(WebhookDelivery).toBeDefined();
  });

  it('exposes the DTOs', () => {
    expect(CreateTriggerDTO).toBeDefined();
    expect(UpdateTriggerDTO).toBeDefined();
    expect(TriggerWithSecretDTO).toBeDefined();
    expect(WebhookTriggerConfigDTO).toBeDefined();
  });

  it('exposes the enums', () => {
    expect(TriggerKindENUM.WEBHOOK).toBe('WEBHOOK');
    expect(TriggerKindENUM.SCHEDULE).toBe('SCHEDULE');
    expect(SignatureStrategyENUM.HMAC_SHA256).toBe('HMAC_SHA256');
    expect(SignatureStrategyENUM.NONE).toBe('NONE');
    expect(WebhookDeliveryResultENUM.ACCEPTED).toBe('ACCEPTED');
    expect(WebhookDeliveryResultENUM.SIGNATURE_INVALID).toBe('SIGNATURE_INVALID');
  });

  it('default webhook config has sane defaults matching the spec', () => {
    expect(DEFAULT_WEBHOOK_TRIGGER_CONFIG.signatureStrategy).toBe(SignatureStrategyENUM.HMAC_SHA256);
    expect(DEFAULT_WEBHOOK_TRIGGER_CONFIG.signatureHeader).toBe('X-Kf-Signature');
    expect(DEFAULT_WEBHOOK_TRIGGER_CONFIG.timestampHeader).toBe('X-Kf-Timestamp');
    expect(DEFAULT_WEBHOOK_TRIGGER_CONFIG.replayWindowSeconds).toBe(300);
    expect(DEFAULT_WEBHOOK_TRIGGER_CONFIG.maxBodyBytes).toBe(1_048_576);
    expect(DEFAULT_WEBHOOK_TRIGGER_CONFIG.vendor).toBe('generic');
  });
});
