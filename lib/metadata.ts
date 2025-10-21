import { Metadata } from 'next';
import { Locale } from '@/types/localization';

// Translation keys for common metadata
const metadataTranslations = {
  en: {
    title: 'Artist Rider',
    description: 'Music Tech Translator - Professional rider management for musicians',
    keywords: 'music, rider, stage, technical, equipment, band, concert, performance',
  },
  ru: {
    "title": "Райдер Артиста",
    "description": "Переводчик Музыкальных Технологий - Профессиональное управление райдерами для музыкантов",
    "keywords": "музыка, райдер, сцена, технический, оборудование, группа, концерт, выступление",
  },
} as const;

export const generateLocalizedMetadata = (
  locale: Locale = Locale.English,
  pageTitle?: string,
  pageDescription?: string
): Metadata => {
  const translations = metadataTranslations[locale];
  
  return {
    title: pageTitle ? `${pageTitle} | ${translations.title}` : translations.title,
    description: pageDescription || translations.description,
    keywords: translations.keywords,
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:8888'),
    openGraph: {
      title: pageTitle ? `${pageTitle} | ${translations.title}` : translations.title,
      description: pageDescription || translations.description,
      type: 'website',
      locale: locale,
      alternateLocale: locale === Locale.English ? Locale.Russian : Locale.English,
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle ? `${pageTitle} | ${translations.title}` : translations.title,
      description: pageDescription || translations.description,
    },
    alternates: {
      languages: {
        en: '/en',
        ru: '/ru',
      },
    },
  };
};

export const getLocalizedPageTitle = (key: string, locale: Locale = Locale.English): string => {
  // This would typically come from your translation files
  // For now, we'll return the key as fallback
  return `${key} (${locale})`;
};