'use client';

import EmptyPage from '@/components/empty-page';
import React, { FC, JSX } from 'react';
import { TypographyH3 } from '@/components/ui/typography';
import { useRouter } from 'next/navigation';
import { p } from '@/global/routes';
import Link from 'next/link';
import { getAllStorageKeys, getLocalStorageItem } from '@/redux/helpers/storage-helpers';
import { LocalStorageKeys, StoredRiderData } from '@/feature/storage/const';

const Page: FC = (): JSX.Element => {
  const router = useRouter();

  const riderListOptions: StoredRiderData[] = [];

  const handlerClick = (index?: number) => {
    router.push(p('/riders/group/'));
  };

  const storageAllRiderKeys =
    getAllStorageKeys()?.filter(k => k.startsWith(LocalStorageKeys.RIDER_PREFIX)) ?? [];

  storageAllRiderKeys.map(key => {
    riderListOptions.push(getLocalStorageItem(key));
  });

  return (
    <EmptyPage>
      <>
        {riderListOptions.map((data, index) => (
          <div key={index} onClick={() => handlerClick(index)} className={'cursor-pointer'}>
            <TypographyH3>{data.groupInfo.name}</TypographyH3>
          </div>
        ))}
        <div onClick={handlerClick} className={'cursor-pointer'}>
          <TypographyH3>+ Create New Rider</TypographyH3>
        </div>
      </>
    </EmptyPage>
  );
};

export default Page;
