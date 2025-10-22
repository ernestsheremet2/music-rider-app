'use client';

import { TypographyH1 } from '@/components/ui/typography';
import React, { FC, JSX } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { TranslationKey } from '@/types/translation-keys';

interface EmptyPageProp {
  pageNameTransKey: TranslationKey;
  children?: JSX.Element;
}

const EmptyPage: FC<EmptyPageProp> = ({ pageNameTransKey, children }): JSX.Element => {
  const { t } = useI18n();

  return (
    <div className={'container flex flex-col gap-6 items-center justify-center h-full w-full'}>
      <TypographyH1>{t(pageNameTransKey)}</TypographyH1>

      {children}
    </div>
  );
};

export default EmptyPage;
