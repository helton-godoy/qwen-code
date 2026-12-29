import { expect, it } from 'vitest';
import { EN } from './i18n';
import { PT_BR } from './i18n-pt-br';

it('matches the English catalog', () => {
  expect(Object.keys(EN).filter((key) => !(key in PT_BR))).toEqual([]);
  expect(Object.keys(PT_BR).filter((key) => !(key in EN))).toEqual([]);
});
