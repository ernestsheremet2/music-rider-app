'use client';

import BottomTab, { type TabItem } from '@/components/elements/bottom-tab/bottom-tab';
import { HeartIcon, HelpCircleIcon, InfoIcon, SettingsIcon } from 'lucide-react';
import React, { FC, JSX } from 'react';
import { useGetRiderLoaded } from '@/hooks/data-hooks/use-get-rider-loaded';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }): JSX.Element => {
  const tabs: TabItem[] = [
    {
      labelTransKey: 'settings',
      path: '/common/settings/',
      icon: <SettingsIcon />,
    },
    {
      labelTransKey: 'aboutProgram',
      path: '/common/about/',
      icon: <InfoIcon />,
    },
    {
      labelTransKey: 'help',
      path: '/common/help/',
      icon: <HelpCircleIcon />,
    },
    {
      labelTransKey: 'donate',
      path: '/common/donate/',
      icon: <HeartIcon />,
    },
  ];

  return (
    <div className={'pb-15'}>
      <BottomTab tabs={tabs} />
      {children}
    </div>
  );
};

export default Layout;
