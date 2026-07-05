import {
  ConsentAckModeENUM,
  ConsentFeatureKeyENUM,
  ConsentFrequencyENUM,
  ConsentGateTypeENUM,
  ConsentNoticeStatusENUM,
} from '../../src/shared/enums/consent.enum.js';
import { PermissionENUM } from '../../src/shared/enums/permission.enum.js';

describe('consent enums', () => {
  it('keys equal values', () => {
    expect(ConsentGateTypeENUM.FEATURE).toBe('FEATURE');
    expect(Object.values(ConsentGateTypeENUM)).toEqual(['FEATURE', 'APP_WIDE']);
    expect(Object.values(ConsentFeatureKeyENUM)).toEqual(['COMMUNITY_TEMPLATES', 'COMMUNITY_FORUM']);
    expect(Object.values(ConsentAckModeENUM)).toEqual(['PER_USER', 'ORG']);
    expect(Object.values(ConsentFrequencyENUM)).toEqual(['ONCE', 'EVERY_TIME']);
    expect(Object.values(ConsentNoticeStatusENUM)).toEqual(['DRAFT', 'ACTIVE', 'ARCHIVED']);
  });
  it('CONSENT_NOTICE_MANAGE exists', () => {
    expect(PermissionENUM.CONSENT_NOTICE_MANAGE).toBe('CONSENT_NOTICE_MANAGE');
  });
});
