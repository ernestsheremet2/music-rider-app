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
      className={`fixed top-0 w-full z-2 p-4 bg-muted ${className}`}
    >
      <div className={'container flex items-center justify-between'}>
        <h1 className="text-xl font-semibold text-gray-900">{titleTransKey && t(titleTransKey)}</h1>

        {showLanguageSelector && <LanguageSelector />}
      </div>
    </header>
  );
};
