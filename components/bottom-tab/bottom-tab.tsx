'use client';

import { HStack, Pressable, Text } from '@/components/ui';
import { useState } from 'react';

const tabs = [
  {
    label: 'Group',
    link: '',
  },
  {
    label: 'Instruments',
    link: '',
  },
  {
    label: 'Monitors',
    link: '',
  },
  {
    label: 'Stage plan',
    link: '',
  },
  {
    label: 'PA System/FOH',
    link: '',
  },
];

const BottomTab = () => {
  const [selectedTab, setSelectedTab] = useState(tabs[0].label);

  return (
    <HStack className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full p-1.5 items-center border border-outline-200">
      {tabs.map(tab => (
        <Pressable
          key={tab.label}
          className={`rounded-full px-3 py-1.5 ${
            selectedTab === tab.label ? 'bg-background-100' : 'bg-transparent'
          }`}
          onPress={() => setSelectedTab(tab.label)}
        >
          <Text size="sm" className="font-medium">
            {tab.label}
          </Text>
        </Pressable>
      ))}
    </HStack>
  );
};
export default BottomTab;
