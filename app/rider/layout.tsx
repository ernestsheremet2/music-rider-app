import BottomTab, { type TabItem } from '@/components/bottom-tab/bottom-tab';
import React, { FC, JSX } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }): JSX.Element => {
  const tabs: TabItem[] = [
    {
      label: 'Group',
      path: 'group',
    },
    {
      label: 'Instruments',
      path: 'instruments',
    },
    {
      label: 'Monitors',
      path: 'monitors',
    },
    {
      label: 'Stage plan',
      path: 'stage-plan',
    },
    {
      label: 'PA System/FOH',
      path: 'pa-system-foh',
    },
  ];

  return (
    <>
      <BottomTab tabs={tabs} />
      {children}
    </>
  );
};

export default Layout;
