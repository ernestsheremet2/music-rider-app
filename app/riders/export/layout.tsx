'use client';

import BottomTab, { type TabItem } from '@/components/elements/bottom-tab/bottom-tab';
import { FileTextIcon, ListIcon } from 'lucide-react';
import React, { FC, JSX, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { getCurrentRiderId } from '@/redux/selectors/app-state-selectors';
import { getRiderStorageKey } from '@/feature/storage/const';
import { getLocalStorageItem } from '@/redux/helpers/storage-helpers';
import { useRiderStoreInit } from '@/hooks/use-rider-store-init';
import { getGroupInfoState } from '@/redux/selectors/group-info-selectors';
import { StoredRiderData } from '@/redux/store/type';
import { useGetRiderLoaded } from '@/hooks/data-hooks/use-get-rider-loaded';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }): JSX.Element => {
  const { isRiderLoaded } = useGetRiderLoaded();

  const tabs: TabItem[] = [
    {
      labelTransKey: 'export',
      path: '/riders/export/document/',
      icon: <FileTextIcon />,
    },
    {
      labelTransKey: 'allNeeds',
      path: '/riders/export/equipment-list/',
      icon: <ListIcon />,
    },
  ];

  return isRiderLoaded ? (
    <div className={'pb-15'}>
      <BottomTab tabs={tabs} />
      {children}
    </div>
  ) : (
    <></>
  );
};

export default Layout;
