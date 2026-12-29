import type { Messages, WebShellLanguage } from './i18n.js';
import { PT_BR_TRANSCRIPT } from './i18n/pt-br-transcript.js';
import { AR } from './i18n-ar.js';
import { RU } from './i18n-ru.js';
import { ZH } from './i18n-zh-cn.js';
import { ZH_TW } from './i18n-zh-tw.js';

export const eagerCatalogs = new Map<WebShellLanguage, Messages>([
  ['zh-CN', ZH],
  ['zh-TW', ZH_TW],
  ['ru', RU],
  ['ar', AR],
  ['pt-BR', PT_BR_TRANSCRIPT],
]);

export const lazyCatalogs = new Map<
  WebShellLanguage,
  () => Promise<Messages>
>();
