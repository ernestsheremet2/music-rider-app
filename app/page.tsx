'use client';

import EmptyPage from '@/components/empty-page';
import { Fab, FabLabel } from '@/components/ui/fab';
import Link from 'next/link';
import React, { FC, JSX } from 'react';

const Page: FC = (): JSX.Element => {
  return (
    <>
      <EmptyPage pageName={'Home'}>
        <Fab
          size="md"
          placement="bottom center"
          isHovered={false}
          isDisabled={false}
          isPressed={false}
        >
          <Link href={'/rider'}>
            {/*<FabIcon as={AddIcon} />*/}
            <FabLabel>Go To Rider</FabLabel>
          </Link>
        </Fab>
      </EmptyPage>
    </>
  );
};

export default Page;
