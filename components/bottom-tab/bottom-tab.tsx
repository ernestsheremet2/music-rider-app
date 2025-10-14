'use client';

import { HStack, Pressable, Text } from '@/components/ui';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { type FC, useState } from 'react';

export type TabItem = {
  label: string;
  path: string;
}

interface BottomTabProps {
  tabs: TabItem[];
}

const BottomTab: FC<BottomTabProps> = ({ tabs }) => {
  const pathname = usePathname();

  const getTabPathname = (tabPath: string): string => `/rider/${tabPath}`;

  return (
    <HStack className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full p-1.5 items-center border border-outline-200">
      {tabs.map(tab => (
        <Link
          key={tab.path}
          className={`rounded-full px-3 py-1.5 ${
            pathname === getTabPathname(tab.path) ? 'bg-background-100' : 'bg-transparent'
          }`}
          href={getTabPathname(tab.path)}
        >
          <div className="text-sm font-medium">
            {tab.label}
          </div>
        </Link>
      ))}
    </HStack>
  );
};
export default BottomTab;
