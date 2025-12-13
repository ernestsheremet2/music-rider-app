'use client';

import { FileTextIcon, ListIcon } from 'lucide-react';
import React, { FC, JSX } from 'react';
import { useGetRiderLoaded } from '@/hooks/data-hooks/use-get-rider-loaded';
import { ComponentWithChildren } from '@/types/common-types';
import BaseLayout from '@/components/layouts/base-layout/base-layout';
import { NavigationTabItem } from '@/components/layouts/base-layout/type';

const Layout: FC<ComponentWithChildren> = ({ children }): JSX.Element => {
  const { isRiderLoaded } = useGetRiderLoaded();

  const tabs: NavigationTabItem[] = [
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

  return isRiderLoaded ? <BaseLayout tabs={tabs}>{children}</BaseLayout> : <></>;
};

export default Layout;
