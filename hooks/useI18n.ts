import { useTranslation } from 'react-i18next';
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

  // Typed translation function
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
 * Hook for common translations
 */
export const useCommonTranslations = () => {
  const { t } = useI18n();

  return {
    loading: t('common.loading'),
    error: t('common.error'),
    success: t('common.success'),
    cancel: t('common.cancel'),
    save: t('common.save'),
    edit: t('common.edit'),
    delete: t('common.delete'),
    add: t('common.add'),
    search: t('common.search'),
    filter: t('common.filter'),
    clear: t('common.clear'),
    submit: t('common.submit'),
    close: t('common.close'),
    back: t('common.back'),
    next: t('common.next'),
    previous: t('common.previous'),
    home: t('common.home'),
  };
};

/**
 * Hook for navigation translations
 */
export const useNavigationTranslations = () => {
  const { t } = useI18n();

  return {
    group: t('navigation.group'),
    instruments: t('navigation.instruments'),
    monitors: t('navigation.monitors'),
    stagePlan: t('navigation.stagePlan'),
    paSystemFoh: t('navigation.paSystemFoh'),
  };
};
