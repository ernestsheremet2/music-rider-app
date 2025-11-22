import { JSX, useEffect, useState } from 'react';

export interface AnimatedTabItem<T extends string = string> {
  name: T;
  component: () => JSX.Element;
}

interface AminatedTabsProps<T extends string = string> {
  currentTabName: T;
  tabs: AnimatedTabItem<T>[];
}

const AnimatedTabs = ({ currentTabName, tabs }: AminatedTabsProps): JSX.Element => {
  const [index, setIndex] = useState(0);
  // const [currentComponent, setCurrentComponent] = useState<JSX.Element | null>(null);

  // const setComponent = async (tabsName: string) => {
  //   const index = tabs.findIndex(t => t.name === tabsName);
  //   console.log(tabs[index].component());
  //   const newComponent = await tabs[index].component();
  //
  //   setCurrentComponent(newComponent);
  // };
  //
  // useEffect(() => {
  //   void setComponent(currentTabName);
  // }, [currentTabName]);

  useEffect(() => {
    setIndex(tabs.findIndex(t => t.name === currentTabName));
  }, [currentTabName]);

  // return useMemo(() => <>{tabs[index]?.component()}</>, []);
  return tabs[index].component();
};

export default AnimatedTabs;
