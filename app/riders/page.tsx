'use client';

import EmptyPage from '@/components/empty-page';
import React, { FC, JSX } from 'react';
import { TypographyH4 } from '@/components/ui/typography';
import { useRouter } from 'next/navigation';
import { p } from '@/global/routes';
import { getAllStorageKeys, getLocalStorageItem } from '@/redux/helpers/storage-helpers';
import { LocalStorageKeys } from '@/feature/storage/const';
import { useRiderStoreInit } from '@/hooks/use-rider-store-init';
import { isNil } from 'es-toolkit';
import { StoredRiderData } from '@/redux/store/type';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const Page: FC = (): JSX.Element => {
  const router = useRouter();
  const { initRider } = useRiderStoreInit();

  const riderListOptions: StoredRiderData[] = [];

  const storageAllRiderKeys =
    getAllStorageKeys()?.filter(k => k.startsWith(LocalStorageKeys.RIDER_PREFIX)) ?? [];

  storageAllRiderKeys.map(key => {
    riderListOptions.push(getLocalStorageItem(key));
  });

  const handlerClick = (index?: number) => {
    initRider(isNil(index) ? undefined : riderListOptions[index]);

    router.push(p('/riders/group/'));
  };

  return (
    <EmptyPage>
      <Card>
        {riderListOptions.map((data, index) => (
          <React.Fragment key={index}>
            <Button variant={'ghost'} onClick={() => handlerClick(index)}>
              <TypographyH4 className={'cursor-pointer'}>{data.groupInfo.name}</TypographyH4>
            </Button>
            <hr />
          </React.Fragment>
        ))}
        <Button variant={'default'} onClick={() => handlerClick()}>
          + Create New Rider
        </Button>
      </Card>
    </EmptyPage>
  );
};

export default Page;
