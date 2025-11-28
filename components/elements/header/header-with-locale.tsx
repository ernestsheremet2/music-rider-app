'use client';

import React from 'react';
import { LanguageSelector } from '@/components/elements/language-selector/language-selector';
import { useI18n } from '@/hooks/use-i18n';
import { useSelector } from 'react-redux';
import { TypographyH4, TypographySmall } from '@/components/ui/typography';
import {getCurrentPageProps} from "@/redux/selectors/dynamic-app-state-selectors";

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
    <header className={`fixed top-0 w-full z-2 p-4 bg-muted ${className}`}>
      <div className={'container flex items-center justify-between '}>
        <TypographyH4 className={'text-gray-900'}>{titleTransKey && t(titleTransKey)}</TypographyH4>
        <TypographySmall className={'text-muted-foreground'}>version: {process.env.APP_VERSION}</TypographySmall>

        {showLanguageSelector && <LanguageSelector />}
      </div>
    </header>
  );
};
