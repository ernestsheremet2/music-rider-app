'use client';

import React from 'react';
import { LanguageSelector } from '@/components/elements/language-selector/language-selector';
import { useI18n } from '@/hooks/useI18n';
import { useSelector } from 'react-redux';
import { getCurrentPageProps } from '@/redux/selectors/appStateSelectors';

interface HeaderProps {
  showLanguageSelector?: boolean;
  className?: string;
}

export const HeaderWithLocale: React.FC<HeaderProps> = ({
  showLanguageSelector = true,
  className = '',
}) => {
  const { t } = useI18n();
  const { titleTransKey } = useSelector(getCurrentPageProps);

  return (
    <header
      className={`fixed top-0 w-full z-2 flex items-center justify-between p-4 bg-white border-b border-gray-200 ${className}`}
    >
      <div className="flex items-center">
        <h1 className="text-xl font-semibold text-gray-900">{titleTransKey && t(titleTransKey)}</h1>
      </div>

      <div className="flex items-center gap-2">{showLanguageSelector && <LanguageSelector />}</div>
    </header>
  );
};
