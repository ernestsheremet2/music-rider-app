import { JSX, useEffect, useMemo, useState } from 'react';
import FlexSizeWrapper from '@/components/flex-size-wrapper';
import { cn } from '@/lib/utils';

export interface AnimatedTabItem<T extends string = string> {
  name: T;
  component: () => JSX.Element;
}

interface AnimatedTabsProps<T extends string = string> {
  currentTabName: T;
  tabs: AnimatedTabItem<T>[];
}

const AnimatedTabs = ({ currentTabName, tabs }: AnimatedTabsProps): JSX.Element => {
  const [index, setIndex] = useState(0);
  const [transitionPhase, setTransitionPhase] = useState(0);

  //

  useEffect(() => {
    const newIndex = tabs.findIndex(t => t.name === currentTabName);
    if (newIndex !== index && newIndex !== -1) {
      setTransitionPhase(1);

      setTimeout(() => {
        setIndex(newIndex);
        setTransitionPhase(2);
      }, 150);

      setTimeout(() => {
        setTransitionPhase(0);
      }, 300);
    }
  }, [currentTabName]);

  return (
    <FlexSizeWrapper>
      <div
        className={cn({
          'animate-to-left': transitionPhase === 1,
          'animate-from-right': transitionPhase === 2,
        })}
        // style={{ minHeight: '200px' }}
      >
        {tabs[index]?.component()}
      </div>
    </FlexSizeWrapper>
  );
};

export default AnimatedTabs;
