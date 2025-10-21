import { enTranslations, TranslationStructure } from '@/data/locales/en';

// Helper type to extract nested keys as dot notation
type NestedKeyOf<T> = {
  [K in keyof T]: T[K] extends string
    ? K
    : T[K] extends object
      // ? `${K & string}.${NestedKeyOf<T[K]> & string}`
      ? `${K & string}.${keyof T[K] & string}`
      : never;
}[keyof T];

export type TranslationKey = NestedKeyOf<typeof enTranslations>;
