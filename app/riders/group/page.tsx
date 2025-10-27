'use client';

import React, { FC, JSX, useState } from 'react';
import { useI18n } from '@/hooks/useI18n';
import GroupLogo from '@/app/riders/group/componants/group-logo';
import MyGroupNameFiled from '@/app/riders/group/componants/my-group-name-filed';

const Page: FC = (): JSX.Element => {
  const { t } = useI18n();

  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  const handleLogoChange = (file: File | null) => {
    if (file) {
      const url = URL.createObjectURL(file);
      setLogoUrl(url);
    }
  };

  const handleLogoRemove = () => {
    if (logoUrl) {
      URL.revokeObjectURL(logoUrl);
      setLogoUrl(null);
    }
  };

  //

  const [groupName, setGroupName] = useState('Group Nmae');

  return (
    <div className={'container flex flex-col gap-y-4'}>
      <GroupLogo
        logoUrl={logoUrl || undefined}
        onLogoChange={handleLogoChange}
        onLogoRemove={handleLogoRemove}
        editable={true}
      />

      <MyGroupNameFiled
        value={groupName}
        onValueChange={setGroupName}
        placeholder="Enter your band name..."
        // required
        maxLength={50}
      />
    </div>
    // <GroupLogoExample />
  );
};

export default Page;
