import { describe, expect, it } from 'vitest';
import {
  getTranslator,
  languageDirection,
  languageLabel,
  languageSettingToWebShellLanguage,
  loadLanguage,
  normalizeLanguage,
} from './i18n';
import { PT_BR } from './i18n-pt-br';

describe('Brazilian Portuguese Web Shell', () => {
  it.each(['pt', 'pt-BR', 'pt_BR', 'PT-br', 'pt-PT'])(
    'normalizes %s from settings and hosts',
    (language) => {
      expect(normalizeLanguage(language)).toBe('pt-BR');
      expect(languageSettingToWebShellLanguage(language)).toBe('pt-BR');
    },
  );

  it.each(['Portuguese', 'Português', 'portugues'])(
    'maps the %s setting to Brazilian Portuguese',
    (language) => {
      expect(languageSettingToWebShellLanguage(language)).toBe('pt-BR');
    },
  );

  it('uses a left-to-right catalog with translated labels and values', async () => {
    await loadLanguage('pt-BR');
    const t = getTranslator('pt-BR');
    expect(languageDirection('pt-BR')).toBe('ltr');
    expect(languageLabel('pt-BR')).toBe('Português (Brasil) [pt-BR]');
    expect(t('activity.title')).toBe('Atividade');
    expect(t('activity.result', { succeeded: 2, failed: 1 })).toContain('2');
    expect(t('activity.result', { succeeded: 2, failed: 1 })).toContain('1');
    expect(PT_BR['subscription.signedOut']).toContain('/auth');
  });

  it('formats singular and plural counts', async () => {
    await loadLanguage('pt-BR');
    const t = getTranslator('pt-BR');
    expect(t('changeOverview.files', { count: 1 })).toContain('1');
    expect(t('changeOverview.files', { count: 2 })).toContain('2');
    expect(t('changeOverview.files', { count: 1 })).not.toBe(
      t('changeOverview.files', { count: 2 }),
    );
  });
});
