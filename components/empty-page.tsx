import { Heading } from '@/components/ui/heading';
import React, { FC, JSX } from 'react';

interface EmptyPageProp {
  pageName: string;
  children?: JSX.Element;
}

const EmptyPage: FC<EmptyPageProp> = ({ pageName, children }): JSX.Element => {
  return (
    <div className={'flex items-center justify-center h-full w-full'}>
      <Heading>{pageName}</Heading>

      {children}
    </div>
  );
};

export default EmptyPage;
