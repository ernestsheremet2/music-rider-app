import { enTranslations } from '@/data/locales/en';

export enum Locale {
  English = 'en',
  Russian = 'ru'
}

export type LocalizedString = Record<Locale, string>;

export const LocaleLabels: LocalizedString = {
  [Locale.English]: 'English',
  [Locale.Russian]: 'Русский',
};

type AllValuesAsString<T> = {
  [K in keyof T]: T[K] extends string
    ? string
    : T[K] extends object
      ? // ? AllValuesAsString<T[K]>
      {
        [Key in keyof T[K]]: string;
      }
      : never;
};

export type TranslationStructure = AllValuesAsString<typeof enTranslations>;
