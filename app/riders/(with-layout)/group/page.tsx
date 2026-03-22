'use client';

import React, { FC, JSX, useState } from 'react';
import GroupLogo from '@/app/riders/(with-layout)/group/componants/group-logo';
import GroupNameFiled from '@/app/riders/(with-layout)/group/componants/group-name-filed';
import FlexSizeWrapper from '@/components/flex-size-wrapper';
import { useDispatch, useSelector } from 'react-redux';
import { getGroupInfoState } from '@/redux/selectors/group-info-selectors';
import { changeGroupName } from '@/redux/slices/group-info-slice';
import GroupMembers from '@/app/riders/(with-layout)/group/componants/group-members';
import { Card } from '@/components/ui/card';
import ContentContainer from '@/components/elements/content-container';

const Page: FC = (): JSX.Element => {
  const dispatch = useDispatch();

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
    <ContentContainer>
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

      <GroupMembers />
    </ContentContainer>
  );
};

export default Page;
