'use client';

import { Map, Mic, Music, Users, Volume2 } from 'lucide-react';
import React, { FC, JSX } from 'react';
import { getRiderPath } from '@/global/routes';
import { useGetRiderLoaded } from '@/hooks/data-hooks/use-get-rider-loaded';
import { ComponentWithChildren } from '@/types/common-types';
import BaseLayout from '@/components/layouts/base-layout/base-layout';
import { NavigationTabItem } from '@/components/layouts/base-layout/type';

const Layout: FC<ComponentWithChildren> = ({ children }): JSX.Element => {
  const { isRiderLoaded } = useGetRiderLoaded();

  const tabs: NavigationTabItem[] = [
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
      labelTransKey: 'paSystem',
      path: getRiderPath('pa-system-foh'),
      icon: <Mic />,
    },
  ];

  return isRiderLoaded ? <BaseLayout tabs={tabs}>{children}</BaseLayout> : <></>;
};

export default Layout;
