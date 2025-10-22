import EmptyPage from '@/components/empty-page';
import React, { FC, JSX } from 'react';

const Page: FC = (): JSX.Element => {
  return <EmptyPage pageNameTransKey={'instruments.title'} />;
};

export default Page;
