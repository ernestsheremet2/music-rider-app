'use client';

import React from 'react';
import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useI18n } from '@/hooks/use-i18n';
import { Locale, LocaleLabels } from '@/types/localization';
import SelectField from '@/components/elements/form/select-field';

interface LanguageSelectorProps {
  className?: string;
  variant?: 'default' | 'ghost' | 'outline';
  size?: 'default' | 'sm' | 'lg';
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  className = '',
  variant = 'ghost',
  size = 'default',
}) => {
  const { t, currentLanguage, changeLanguage } = useI18n();

  const handleLanguageChange = (locale: Locale) => {
    void changeLanguage(locale);
  };

  return (
    <SelectField
      defaultValue={currentLanguage}
      label={t('choiceLanguage')}
      onChange={handleLanguageChange}
      options={Object.entries(LocaleLabels).map(([locale, label]) => ({
        label,
        value: locale as Locale,
      }))}
    />

    // <DropdownMenu>
    //   <DropdownMenuTrigger asChild>
    //     <Button
    //       variant={variant}
    //       size={size}
    //       className={`flex items-center gap-2 ${className}`}
    //     >
    //       <Globe className="h-4 w-4" />
    //       <span className="hidden sm:inline">
    //         {LocaleLabels[currentLanguage]}
    //       </span>
    //     </Button>
    //   </DropdownMenuTrigger>
    //
    //   <DropdownMenuContent align="end">
    //     {Object.entries(LocaleLabels).map(([locale, label]) => (
    //       <DropdownMenuItem
    //         key={locale}
    //         onClick={() => handleLanguageChange(locale as Locale)}
    //         className={`flex items-center gap-2 cursor-pointer ${
    //           currentLanguage === locale ? 'bg-accent' : ''
    //         }`}
    //       >
    //         <span>{label}</span>
    //         {currentLanguage === locale && (
    //           <span className="text-xs text-muted-foreground">✓</span>
    //         )}
    //       </DropdownMenuItem>
    //     ))}
    //   </DropdownMenuContent>
    // </DropdownMenu>
  );
};
