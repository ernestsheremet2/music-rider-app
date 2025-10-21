import { TypographyH1 } from '@/components/ui/typography';
import React, { FC, JSX } from 'react';

interface EmptyPageProp {
  pageName: string;
  children?: JSX.Element;
}

const EmptyPage: FC<EmptyPageProp> = ({ pageName, children }): JSX.Element => {
  return (
    <div className={'container flex flex-col gap-6 items-center justify-center h-full w-full'}>
      <TypographyH1>{pageName}</TypographyH1>

      {children}
    </div>
  );
};

export default EmptyPage;
