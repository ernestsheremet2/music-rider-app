import React, { useState } from 'react';
import AnimatedTabsWrapper, { AnimatedTabItem } from '@/hooks/animated-tabs/animated-tabs-wrapper';

export const useAnimatedTabs = <T extends string>(tabs: AnimatedTabItem<T>[]) => {
  const [currentTabName, setCurrentTabName] = useState<T>(tabs[0].name);

  const animatedTabs = <AnimatedTabsWrapper key={'key'} currentTabName={currentTabName} tabs={tabs} />;

  return {
    setCurrentTabName,
    animatedTabs,
  };
};
