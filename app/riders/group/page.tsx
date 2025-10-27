'use client';

import EmptyPage from '@/components/empty-page';
import React, { FC, JSX } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useI18n } from '@/hooks/useI18n';
import GroupLogoExample from './componants/group-logo-example';

const Page: FC = (): JSX.Element => {
  const { t } = useI18n();

  return (
    <GroupLogoExample />
    // <EmptyPage>
    //   <>
      
    //   <div className="grid w-full items-center gap-3">
    //     <Label htmlFor="groupName">{t('groupName')}</Label>
    //     <Input id="groupName" type="file" />
    //   </div>
    //   </>
    // </EmptyPage>
  );
};

export default Page;
