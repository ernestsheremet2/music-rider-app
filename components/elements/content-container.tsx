import React, { FC, JSX } from 'react';
import { ComponentWithChildren } from '@/types/common-types';

const ContentContainer: FC<ComponentWithChildren> = ({ children }): JSX.Element => {
  return <div className={'content-container flex flex-col gap-y-4'}>{children}</div>;
};

export default ContentContainer;
