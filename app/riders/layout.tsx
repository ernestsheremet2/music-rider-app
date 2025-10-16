import BottomTab, { type TabItem } from '@/components/bottom-tab/bottom-tab';
import { Users, Music, Volume2, Map, Mic } from 'lucide-react';
import React, { FC, JSX } from 'react';
import { getRiderPath } from '@/global/routes';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }): JSX.Element => {
  const tabs: TabItem[] = [
    {
      label: 'Group',
      path: getRiderPath('group'),
      icon: <Users />,
    },
    {
      label: 'Instruments',
      path: getRiderPath('instruments'),
      icon: <Music />,
    },
    {
      label: 'Monitors',
      path: getRiderPath('monitors'),
      icon: <Volume2 />,
    },
    {
      label: 'Stage plan',
      path: getRiderPath('stagePlan'),
      icon: <Map />,
    },
    {
      label: 'PA System/FOH',
      path: getRiderPath('paSystemFoh'),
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
