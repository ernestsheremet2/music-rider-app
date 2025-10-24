'use client';

import EmptyPage from '@/components/empty-page';
import React, { FC, JSX } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useI18n } from '@/hooks/useI18n';

const Page: FC = (): JSX.Element => {
  const { t } = useI18n();

  return (
    <EmptyPage pageNameTransKey={'group'}>
      <div className="grid w-full max-w-sm items-center gap-3">
        <Label htmlFor="groupName">{t('groupName')}</Label>
        <Input id="groupName" type="file" />
      </div>
    </EmptyPage>
  );
};

export default Page;
