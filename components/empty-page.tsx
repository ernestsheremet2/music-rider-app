'use client';

import { TypographyH1 } from '@/components/ui/typography';
import React, { FC, JSX } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { TranslationKey } from '@/types/translation-keys';
import { useSelector } from 'react-redux';
import { getCurrentPageProps } from '@/redux/selectors/appStateSelectors';

interface EmptyPageProp {
  children?: JSX.Element;
}

const EmptyPage: FC<EmptyPageProp> = ({ children }): JSX.Element => {
  const { t } = useI18n();
  const { titleTransKey } = useSelector(getCurrentPageProps);

  return (
    <div className={'container flex flex-col gap-6 items-center justify-center h-full w-full'}>
      <TypographyH1>{titleTransKey ? t(titleTransKey) : t('common.noTitle')}</TypographyH1>

      {children}
    </div>
  );
};

export default EmptyPage;
