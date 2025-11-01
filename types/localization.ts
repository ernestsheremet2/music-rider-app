import { enTranslations } from '@/data/locales/en';
import { ConstObjectToType } from '@/types/ts-utils';

export enum Locale {
  English = 'en',
  Russian = 'ru',
}

export type LocalizedString = Record<Locale, string>;

export const LocaleLabels: LocalizedString = {
  [Locale.English]: 'English',
  [Locale.Russian]: 'Русский',
};



export type TranslationStructure = ConstObjectToType<typeof enTranslations>;
