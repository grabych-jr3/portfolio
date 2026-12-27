import { en } from './en';
import { pl } from './pl';
import { LOCALES, type Content, type Locale } from './types';

const content: Record<Locale, Content> = { en, pl };

export const getContent = (locale: Locale): Content => content[locale];

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);
