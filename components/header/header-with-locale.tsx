'use client';

import React from 'react';
import { LanguageSelector } from '@/components/language-selector/language-selector';
import { useI18n } from '@/hooks/useI18n';

interface HeaderProps {
  title?: string;
  showLanguageSelector?: boolean;
  className?: string;
}

export const HeaderWithLocale: React.FC<HeaderProps> = ({
  title,
  showLanguageSelector = true,
  className = '',
}) => {
  const { t } = useI18n();

  return (
    <header className={`flex items-center justify-between p-4 bg-white border-b border-gray-200 ${className}`}>
      <div className="flex items-center">
        <h1 className="text-xl font-semibold text-gray-900">
          {title || t('common.home')}
        </h1>
      </div>
      
      <div className="flex items-center gap-2">
        {showLanguageSelector && <LanguageSelector />}
      </div>
    </header>
  );
};
