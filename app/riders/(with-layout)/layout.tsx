'use client';

import BottomTab, { type TabItem } from '@/components/bottom-tab/bottom-tab';
import { Map, Mic, Music, Users, Volume2 } from 'lucide-react';
import React, { FC, JSX, useEffect, useState } from 'react';
import { getRiderPath } from '@/global/routes';
import { useDispatch, useSelector } from 'react-redux';
import { getCurrentRiderId } from '@/redux/selectors/appStateSelectors';
import { getRiderStorageKey, StoredRiderData } from '@/feature/storage/const';
import { getLocalStorageItem } from '@/redux/helpers/storage-helpers';
import { setMonitorsState } from '@/redux/slices/monitorsSlice';
import { setMusiciansState } from '@/redux/slices/musiciansSlice';
import { setRiderState } from '@/redux/slices/riderSlice';
import { setGroupInfoState } from '@/redux/slices/groupInfoSlice';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }): JSX.Element => {
  const [isRiderLoaded, setIsRiderLoaded] = useState(false);
  const currentRiderId = useSelector(getCurrentRiderId);
  const dispatch = useDispatch();

  if (!currentRiderId) {
    throw new Error('Rider not defined');
  }

  const savedRiderData: StoredRiderData = getLocalStorageItem(getRiderStorageKey(currentRiderId));

  if (!savedRiderData) {
    throw new Error('Saved rider data not found');
  }

  useEffect(() => {
    dispatch(setGroupInfoState(savedRiderData.groupInfo));
    dispatch(setMusiciansState(savedRiderData.musicians));
    dispatch(setMonitorsState(savedRiderData.monitors));
    dispatch(setRiderState(savedRiderData.rider));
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
    <>
      <BottomTab tabs={tabs} />
      {children}
    </>
  ) : (
    <></>
  );
};

export default Layout;
