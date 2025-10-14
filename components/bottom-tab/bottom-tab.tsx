'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type FC } from 'react';

export type TabItem = {
  label: string;
  path: string;
};

interface BottomTabProps {
  tabs: TabItem[];
}

const BottomTab: FC<BottomTabProps> = ({ tabs }) => {
  const pathname = usePathname();

  console.log(pathname);

  const getTabPathname = (tabPath: string): string => `/rider/${tabPath}`;

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full p-1.5 items-center border border-outline-200 flex flex-row">
      {tabs.map(tab => (
        <Link
          key={tab.path}
          className={`rounded-full px-3 py-1.5 ${
            pathname === getTabPathname(tab.path) ? 'bg-muted' : 'bg-transparent'
          }`}
          href={getTabPathname(tab.path)}
        >
          <div className="text-sm font-medium">{tab.label}</div>
        </Link>
      ))}
    </div>
  );
};
export default BottomTab;
