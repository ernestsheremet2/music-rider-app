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
      labelTransKey: 'navigation.group',
      path: getRiderPath('group'),
      icon: <Users />,
    },
    {
      labelTransKey: 'navigation.instruments',
      path: getRiderPath('instruments'),
      icon: <Music />,
    },
    {
      labelTransKey: 'navigation.monitors',
      path: getRiderPath('monitors'),
      icon: <Volume2 />,
    },
    {
      labelTransKey: 'navigation.stagePlan',
      path: getRiderPath('stage-plan'),
      icon: <Map />,
    },
    {
      labelTransKey: 'navigation.paSystemFoh',
      path: getRiderPath('pa-system-foh'),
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
