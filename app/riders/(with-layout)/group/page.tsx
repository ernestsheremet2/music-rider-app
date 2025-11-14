'use client';

import React, { FC, JSX, useState } from 'react';
import { useI18n } from '@/hooks/useI18n';
import GroupLogo from '@/app/riders/(with-layout)/group/componants/group-logo';
import GroupNameFiled from '@/app/riders/(with-layout)/group/componants/group-name-filed';
import FlexSizeWrapper from '@/components/flex-size-wrapper';
import { useDispatch, useSelector } from 'react-redux';
import { getGroupInfoState } from '@/redux/selectors/groupInfoSelectors';
import { changeGroupName } from '@/redux/slices/groupInfoSlice';
import GroupMember from '@/app/riders/(with-layout)/group/componants/group-member';
import { Card } from '@/components/ui/card';

const Page: FC = (): JSX.Element => {
  const dispatch = useDispatch();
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

  const { name: groupName } = useSelector(getGroupInfoState);
  const setGroupName = (name: string) => {
    dispatch(changeGroupName(name));
  };

  return (
    <div className={'container flex flex-col gap-y-4'}>
      <Card>
        <FlexSizeWrapper>
          <GroupLogo
            logoUrl={logoUrl || undefined}
            onLogoChange={handleLogoChange}
            onLogoRemove={handleLogoRemove}
            editable={true}
          />
        </FlexSizeWrapper>

        <FlexSizeWrapper>
          <GroupNameFiled value={groupName} onValueChange={setGroupName} required maxLength={50} />
        </FlexSizeWrapper>
      </Card>

      <GroupMember />
    </div>
    // <GroupLogoExample />
  );
};

export default Page;
