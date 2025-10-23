import { enTranslations } from '@/data/locales/en';

export enum Locale {
  English = 'en',
  Russian = 'ru',
}

export type LocalizedString = Record<Locale, string>;

export const LocaleLabels: LocalizedString = {
  [Locale.English]: 'English',
  [Locale.Russian]: 'Русский',
};

type AllValuesAsString<T> = {
  [K in keyof T]: T[K] extends string
    ? string
    : T[K] extends string[]
      ? string[]
      : T[K] extends Record<string, string | object>
        ? AllValuesAsString<T[K]>
        : never;
};

export type TranslationStructure = AllValuesAsString<typeof enTranslations>;
