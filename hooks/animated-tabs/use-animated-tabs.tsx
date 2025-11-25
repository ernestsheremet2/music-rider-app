import React, { useState } from 'react';
import AnimatedTabs, { AnimatedTabItem } from '@/hooks/animated-tabs/animated-tabs';

export const useAnimatedTabs = <T extends string>(tabs: AnimatedTabItem<T>[]) => {
  const [currentTabName, setCurrentTabName] = useState<T>(tabs[0].name);

  const AnimatedTabsWrapper = <AnimatedTabs currentTabName={currentTabName} tabs={tabs} />;

  return {
    setCurrentTabName,
    AnimatedTabsWrapper,
  };
};
