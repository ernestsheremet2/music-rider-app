import BottomTab, { type TabItem } from '@/components/bottom-tab/bottom-tab';
import { Users, Music, Volume2, Map, Mic } from 'lucide-react';
import React, { FC, JSX } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }): JSX.Element => {
  const tabs: TabItem[] = [
    {
      label: 'Group',
      path: 'group',
      icon: <Users />,
    },
    {
      label: 'Instruments',
      path: 'instruments',
      icon: <Music />,
    },
    {
      label: 'Monitors',
      path: 'monitors',
      icon: <Volume2 />,
    },
    {
      label: 'Stage plan',
      path: 'stage-plan',
      icon: <Map />,
    },
    {
      label: 'PA System/FOH',
      path: 'pa-system-foh',
      icon: <Mic />,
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
