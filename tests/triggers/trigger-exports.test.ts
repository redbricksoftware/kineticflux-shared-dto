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
import { DECORATORS } from '@nestjs/swagger/dist/constants';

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
    expect(WebhookDeliveryResultENUM.TRIGGER_UNPUBLISHED).toBe('TRIGGER_UNPUBLISHED');
  });

  it('default webhook config has sane defaults matching the spec', () => {
    expect(DEFAULT_WEBHOOK_TRIGGER_CONFIG.signatureStrategy).toBe(SignatureStrategyENUM.API_KEY);
    expect(DEFAULT_WEBHOOK_TRIGGER_CONFIG.signatureHeader).toBe('X-Api-Key');
    expect(DEFAULT_WEBHOOK_TRIGGER_CONFIG.timestampHeader).toBeNull();
    expect(DEFAULT_WEBHOOK_TRIGGER_CONFIG.replayWindowSeconds).toBe(300);
    expect(DEFAULT_WEBHOOK_TRIGGER_CONFIG.maxBodyBytes).toBe(1_048_576);
    expect(DEFAULT_WEBHOOK_TRIGGER_CONFIG.vendor).toBe('generic');
  });

  it('WebhookTriggerConfigDTO swagger defaults align with API_KEY mode', () => {
    const signatureMeta = Reflect.getMetadata(
      DECORATORS.API_MODEL_PROPERTIES,
      WebhookTriggerConfigDTO.prototype,
      'signatureStrategy',
    ) as { default?: unknown };
    const signatureHeaderMeta = Reflect.getMetadata(
      DECORATORS.API_MODEL_PROPERTIES,
      WebhookTriggerConfigDTO.prototype,
      'signatureHeader',
    ) as { default?: unknown };
    const timestampHeaderMeta = Reflect.getMetadata(
      DECORATORS.API_MODEL_PROPERTIES,
      WebhookTriggerConfigDTO.prototype,
      'timestampHeader',
    ) as { default?: unknown };

    expect(signatureMeta?.default).toBe(SignatureStrategyENUM.API_KEY);
    expect(signatureHeaderMeta?.default).toBe('X-Api-Key');
    expect(timestampHeaderMeta?.default).toBeNull();
  });
});
