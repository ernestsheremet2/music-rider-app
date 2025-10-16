'use client';

import EmptyPage from '@/components/empty-page';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React, { FC, JSX } from 'react';
import { getRiderPath } from '@/global/routes';

const Page: FC = (): JSX.Element => {
  return (
    <>
      <EmptyPage pageName={'Home'}>
        <Link href={getRiderPath('group')} className={'absolute bottom-8'}>
          <Button variant="default">Go To Rider</Button>
        </Link>
      </EmptyPage>
    </>
  );
};

export default Page;
