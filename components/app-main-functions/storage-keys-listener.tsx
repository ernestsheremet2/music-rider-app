'use client';

import React, { FC, JSX } from 'react';
import { useSelector } from 'react-redux';
import { useEffectNotFirstRender } from '@/hooks/use-effect-not-first-render';
import { type StorageKey, updateLocalStorageItem } from '@/redux/helpers/storage-helpers';
import { type RootState, storedStateKeys } from '@/redux/store/store';

// TODO save all key in same object and add encryption

export interface StoreGroupAllData {};

const StorageKeysListener: FC = (): JSX.Element => {
  return <>{storedStateKeys?.map(key => <StorageKeyListener key={key} storageKey={key} />)}</>;
};

const StorageKeyListener: FC<{ storageKey: StorageKey }> = ({ storageKey }): JSX.Element => {
  const data = useSelector((state: RootState) => state[storageKey]);

  useEffectNotFirstRender(() => {
    // 1.Get current group object by id
    // 2. if not rider - replace key
    // 3. if rider - find by id needed rider and path object riders
    // const


    updateLocalStorageItem(storageKey, data);
  }, [data]);

  return <></>;
};

export default StorageKeysListener;
