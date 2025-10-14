'use client';

import EmptyPage from '@/components/empty-page';
import { Button } from '@/components/ui/button';
import { ArrowUpIcon } from 'lucide-react';
import Link from 'next/link';
import React, { FC, JSX } from 'react';

const Page: FC = (): JSX.Element => {
  return (
    <>
      <EmptyPage pageName={'Home'}>
        <Link className={'absolute bottom-8'} href={'/rider'}>
          <Button variant="default">Go To Rider</Button>
          <ArrowUpIcon />
        </Link>
      </EmptyPage>
    </>
  );
};

export default Page;
