'use client';

import EmptyPage from '@/components/empty-page';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React, { FC, JSX } from 'react';
import { getRiderPath, p } from '@/global/routes';
import { UpdateStatus } from '@/components/update-status/update-status';
import { useRouter } from 'next/navigation';

const Page: FC = (): JSX.Element => {
  return (
    <EmptyPage>
      <>
        {/*<UpdateStatus showClearCache={true} />*/}

        <Link href={p('/riders/')} className={'absolute bottom-8'}>
          <Button variant="default">Go To Riders</Button>
        </Link>
      </>
    </EmptyPage>
  );
};

export default Page;
