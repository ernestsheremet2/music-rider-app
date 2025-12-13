import React, { FC, JSX } from 'react';
import BottomTab from '@/components/layouts/base-layout/bottom-tab';
import { ComponentWithChildren } from '@/types/common-types';
import { useSelector } from 'react-redux';
import { getScreenType } from '@/redux/selectors/dynamic-app-state-selectors';
import { NavigationTabItem } from '@/components/layouts/base-layout/type';
import LeftNavigation from '@/components/layouts/base-layout/left-navigation';

interface BaseLayoutProps extends ComponentWithChildren {
  tabs: NavigationTabItem[];
}

const BaseLayout: FC<BaseLayoutProps> = ({ tabs, children }): JSX.Element => {
  const screenType = useSelector(getScreenType);

  console.log(screenType);

  return screenType === 'desktop' ? (
    <div className={'flex justify-center'}>
      <div className={'min-w-80 h-40 pl-4'}>
        <LeftNavigation tabs={tabs} />
      </div>
      <div className={'w-full'}>{children}</div>
    </div>
  ) : (
    <div className={'pb-22'}>
      <BottomTab tabs={tabs} />
      {children}
    </div>
  );
};

export default BaseLayout;
