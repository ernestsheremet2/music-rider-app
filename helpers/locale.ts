import { LocaleText } from '@/types/old_types';
import { Locale } from '@/types/localization';
import i18n from 'i18next';

// TODO: delete this format in future
export const locale = <T>(text: LocaleText<T> | undefined): T | undefined => {
  const language = i18n.language as Locale;
  if (!text) return undefined;

  const index = language === Locale.Russian ? 1 : 0;

  return text.at(index) || text.filter(v => !!v).at(0);
};
