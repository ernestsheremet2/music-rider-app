'use client';

import { HeartIcon, HelpCircleIcon, InfoIcon, SettingsIcon } from 'lucide-react';
import React, { FC, JSX } from 'react';
import { ComponentWithChildren } from '@/types/common-types';
import BaseLayout from '@/components/layouts/base-layout/base-layout';
import { NavigationTabItem } from '@/components/layouts/base-layout/type';

const Layout: FC<ComponentWithChildren> = ({ children }): JSX.Element => {
  const tabs: NavigationTabItem[] = [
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

  return <BaseLayout tabs={tabs}>{children}</BaseLayout>;
};

export default Layout;
