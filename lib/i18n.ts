import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import { enTranslations } from '@/data/locales/en';
import { ruTranslations } from '@/data/locales/ru';

export const defaultNS = 'translation';
export const resources = {
  en: {
    translation: enTranslations,
  },
  ru: {
    translation: ruTranslations,
  },
} as const;

// Initialize i18next
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    defaultNS,
    resources,
    lng: undefined, // Let the detector determine the language
    fallbackLng: 'en',

    // Language detection configuration
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag', 'path', 'subdomain'],
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng',
    },

    interpolation: {
      escapeValue: false, // React already escapes values
    },

    // Development options
    debug: false, // process.env.NODE_ENV === 'development',

    // React options
    react: {
      useSuspense: false,
    },
  });

export default i18n;
