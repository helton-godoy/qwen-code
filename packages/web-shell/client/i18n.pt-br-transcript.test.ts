import { describe, expect, it } from 'vitest';
import { AR_TRANSCRIPT_MESSAGES } from './i18n/ar-transcript.js';
import { PT_BR_TRANSCRIPT } from './i18n/pt-br-transcript.js';

describe('Brazilian Portuguese transcript catalog', () => {
  it('covers every key used by the Arabic transcript catalog', () => {
    expect(Object.keys(PT_BR_TRANSCRIPT).sort()).toEqual(
      Object.keys(AR_TRANSCRIPT_MESSAGES).sort(),
    );
  });

  it('preserves variables in tool loop messages', () => {
    const message = PT_BR_TRANSCRIPT['error.loopDetected.backstop'];
    expect(typeof message).toBe('function');
    if (typeof message === 'function') {
      expect(message({ limit: 12 })).toContain('12 chamadas de ferramenta');
    }
  });
});
