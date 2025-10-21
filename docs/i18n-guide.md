# Internationalization (i18n) Guide

This project supports multiple languages using react-i18next. Currently supported languages:
- English (en) - Default
- Russian (ru)

## 🚀 Quick Start

### Using Translations in Components

```tsx
import { useI18n } from '@/hooks/useI18n';

const MyComponent = () => {
  const { t } = useI18n();
  
  return (
    <div>
      <h1>{t('navigation.group')}</h1>
      <p>{t('group.description')}</p>
    </div>
  );
};
```

### Using Common Translations

```tsx
import { useCommonTranslations } from '@/hooks/useI18n';

const MyComponent = () => {
  const { save, cancel, loading } = useCommonTranslations();
  
  return (
    <div>
      <button>{save}</button>
      <button>{cancel}</button>
      <span>{loading}</span>
    </div>
  );
};
```

### Using Navigation Translations

```tsx
import { useNavigationTranslations } from '@/hooks/useI18n';

const MyComponent = () => {
  const { group, instruments, monitors } = useNavigationTranslations();
  
  return (
    <nav>
      <a href="/group">{group}</a>
      <a href="/instruments">{instruments}</a>
      <a href="/monitors">{monitors}</a>
    </nav>
  );
};
```

## 🔧 Language Management

### Language Selector Component

```tsx
import { LanguageSelector } from '@/components/language-selector/language-selector';

const Header = () => {
  return (
    <header>
      <LanguageSelector />
    </header>
  );
};
```

### Programmatic Language Change

```tsx
import { useI18n } from '@/hooks/useI18n';
import { Locale } from '@/types/localization';

const MyComponent = () => {
  const { changeLanguage, currentLanguage } = useI18n();
  
  const switchToRussian = () => {
    changeLanguage(Locale.Russian);
  };
  
  return (
    <div>
      <p>Current language: {currentLanguage}</p>
      <button onClick={switchToRussian}>Switch to Russian</button>
    </div>
  );
};
```

## 📁 File Structure

```
locales/
├── en.json          # English translations
└── ru.json          # Russian translations

lib/
├── i18n.ts          # i18next configuration
└── metadata.ts      # Localized metadata helpers

hooks/
└── useI18n.ts       # Custom translation hooks

components/
├── language-selector/
│   └── language-selector.tsx
└── locale-provider/
    └── locale-provider.tsx

types/
└── localization.ts  # Locale types and enums
```

## 🌐 Translation Keys Structure

The translation files are organized by feature:

```json
{
  "common": {
    "loading": "Loading...",
    "save": "Save",
    "cancel": "Cancel"
  },
  "navigation": {
    "group": "Group",
    "instruments": "Instruments"
  },
  "group": {
    "title": "Group Information",
    "members": "Members"
  },
  "validation": {
    "required": "This field is required",
    "minLength": "Minimum {{count}} characters required"
  }
}
```

## 🎯 Features

### 1. Automatic Language Detection
- Detects browser language
- Falls back to localStorage preference
- Defaults to English if detection fails

### 2. Persistent Language Selection
- Saves user's language choice to localStorage
- Remembers preference across sessions

### 3. Component Integration
- BottomTab component supports translation keys
- Header component with language selector
- Tooltip translations

### 4. TypeScript Support
- Full type safety for locale enums
- Type-safe translation keys (can be enhanced)
- IntelliSense support

### 5. Interpolation Support
```tsx
// Translation with variables
t('validation.minLength', { count: 5 })
// Result: "Minimum 5 characters required"
```

## 📝 Adding New Languages

1. Add new locale to enum:
```typescript
// types/localization.ts
export enum Locale {
  English = 'en',
  Russian = 'ru',
  Spanish = 'es', // New language
}
```

2. Add translation file:
```bash
# Create new translation file
touch locales/es.json
```

3. Update i18n configuration:
```typescript
// lib/i18n.ts
import esTranslations from '../locales/es.json';

export const resources = {
  en: { translation: enTranslations },
  ru: { translation: ruTranslations },
  es: { translation: esTranslations }, // Add new language
} as const;
```

## 🔄 Best Practices

1. **Use semantic keys**: `group.members` instead of `members`
2. **Group related translations**: Keep feature translations together
3. **Provide fallbacks**: Always include English translations
4. **Use interpolation**: For dynamic content like counts or names
5. **Test translations**: Verify all languages work correctly
6. **Keep keys consistent**: Use same structure across all language files

## 🐛 Troubleshooting

### Language not changing
- Check if translation file exists
- Verify i18n configuration includes the language
- Clear localStorage if needed

### Missing translations
- Check console for missing key warnings
- Verify key exists in all language files
- Use fallback language (English) as backup

### Loading issues
- Ensure LocaleProvider wraps your app
- Check i18n initialization in browser dev tools
- Verify translation files are being imported correctly