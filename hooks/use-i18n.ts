import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import { Locale } from '@/types/localization';
import { TranslationKey } from '@/types/translation-keys';

/**
 * Custom hook for translations with better TypeScript support
 */

export const useI18n = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = async (language: Locale) => {
    await i18n.changeLanguage(language);
  };

  const getCurrentLanguage = (): Locale => {
    return i18n.language as Locale;
  };

  const isLanguageLoaded = (language: Locale): boolean => {
    return i18n.hasResourceBundle(language, 'translation');
  };

  const translate = (key: TranslationKey, options?: Record<string, unknown>): string => {
    return t(key, options) as string;
  };

  return {
    t: translate,
    i18n,
    currentLanguage: getCurrentLanguage(),
    changeLanguage,
    isLanguageLoaded,
    isReady: i18n.isInitialized,
  };
};

/**
 * Hook for navigation translations
 */
export const useNavigationTranslations = () => {
  const { t } = useI18n();

  return {
    group: t('group'),
    instruments: t('instruments'),
    monitors: t('monitors'),
    stagePlan: t('stagePlan'),
    paSystemFoh: t('paSystemFoh'),
  };
};
