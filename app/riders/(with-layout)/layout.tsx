'use client';

import BottomTab, { type TabItem } from '@/components/elements/bottom-tab/bottom-tab';
import { Map, Mic, Music, Users, Volume2 } from 'lucide-react';
import React, { FC, JSX, useEffect, useState } from 'react';
import { getRiderPath } from '@/global/routes';
import { useSelector } from 'react-redux';
import { getCurrentRiderId } from '@/redux/selectors/app-state-selectors';
import { getRiderStorageKey } from '@/feature/storage/const';
import { getLocalStorageItem } from '@/redux/helpers/storage-helpers';
import { useRiderStoreInit } from '@/hooks/use-rider-store-init';
import { getGroupInfoState } from '@/redux/selectors/group-info-selectors';
import {StoredRiderData} from "@/redux/store/type";
import { toast } from 'sonner';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }): JSX.Element => {
  const [isRiderLoaded, setIsRiderLoaded] = useState(false);

  const currentRiderId = useSelector(getCurrentRiderId);
  const { id: storeRiderId } = useSelector(getGroupInfoState);
  const { initRider } = useRiderStoreInit();

  useEffect(() => {
    if (!currentRiderId) {
      throw new Error('Rider not defined');
    }

    if (currentRiderId === storeRiderId) {
      setIsRiderLoaded(true);
      return;
    }

    const savedRiderData: StoredRiderData = getLocalStorageItem(getRiderStorageKey(currentRiderId));

    if (!savedRiderData) {
      throw new Error('Saved rider data not found');
    }

    initRider(savedRiderData);
    setIsRiderLoaded(true);
  }, []);

  const tabs: TabItem[] = [
    {
      labelTransKey: 'group',
      path: getRiderPath('group'),
      icon: <Users />,
    },
    {
      labelTransKey: 'instruments',
      path: getRiderPath('instruments'),
      icon: <Music />,
    },
    {
      labelTransKey: 'monitors',
      path: getRiderPath('monitors'),
      icon: <Volume2 />,
    },
    {
      labelTransKey: 'stagePlan',
      path: getRiderPath('stage-plan'),
      icon: <Map />,
    },
    {
      labelTransKey: 'paSystemFoh',
      path: getRiderPath('pa-system-foh'),
      icon: <Mic />,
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
