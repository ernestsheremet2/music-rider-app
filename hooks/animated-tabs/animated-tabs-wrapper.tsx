import { JSX, useEffect, useMemo, useState } from 'react';
import FlexSizeWrapper from '@/components/flex-size-wrapper';
import { cn } from '@/lib/utils';
import { isNil } from 'es-toolkit';
import { useCountRender } from '@/hooks/useCountRender';

export interface AnimatedTabItem<T extends string = string> {
  name: T;
  component: () => JSX.Element;
}

interface AnimatedTabsProps<T extends string = string> {
  currentTabName: T;
  tabs: AnimatedTabItem<T>[];
}

let index = 0;

const AnimatedTabsWrapper = ({ currentTabName, tabs }: AnimatedTabsProps): JSX.Element => {
  useCountRender('AnimatedTabs');

  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [isTransition, setIsTransition] = useState(false);
  const [isLeftDirection, setLeftDirection] = useState(true);

  //

  useEffect(() => {
    const newIndex = tabs.findIndex(t => t.name === currentTabName);
    console.log({ newIndex, index });
    if (newIndex === index || newIndex === -1) return;

    setPreviousIndex(index);
    setLeftDirection(newIndex > index);
    setIsTransition(true);
    index = newIndex;
    console.log({ index });

    const timer = setTimeout(() => {
      setPreviousIndex(null);
      setIsTransition(false);
    }, 150);

    return () => {
      clearTimeout(timer);
    };
  }, [currentTabName]);

  useEffect(() => {
    index = 0;
  }, []);

  return (
    <FlexSizeWrapper waitTime={300} className={'relative'}>
      {isNil(previousIndex) ? (
        <></>
      ) : (
        <div
          key={previousIndex}
          className={cn('absolute w-full', [
            isLeftDirection ? 'animate-to-left' : 'animate-to-right',
          ])}
        >
          {tabs[previousIndex]?.component()}
        </div>
      )}

      <div
        key={index}
        className={cn(
          isTransition && [isLeftDirection ? 'animate-from-right' : 'animate-from-left'],
        )}
      >
        {tabs[index]?.component()}
      </div>
    </FlexSizeWrapper>
  );
};

export default AnimatedTabsWrapper;
