'use client';

import React, { FC, JSX } from 'react';
import { useSelector } from 'react-redux';
import { useEffectNotFirstRender } from '@/hooks/use-effect-not-first-render';
import { getLocalStorageItem, updateLocalStorageItem } from '@/redux/helpers/storage-helpers';
import { type RootState } from '@/redux/store/store';
import { getCurrentRiderId } from '@/redux/selectors/appStateSelectors';
import {
  getRiderStorageKey,
  localStorageAppFields,
  LocalStorageAppFields,
  LocalStorageKeys,
  LocalStorageRiderFields,
  localStorageRiderFields,
  StoredRiderData,
} from '@/feature/storage/const';

//

const StorageAppKeyListener: FC<{ storageKey: LocalStorageAppFields }> = ({
  storageKey,
}): JSX.Element => {
  const data = useSelector((state: RootState) => state[storageKey]);

  useEffectNotFirstRender(() => {
    updateLocalStorageItem(storageKey, data);
  }, [data]);

  return <></>;
};

//

const StorageRiderKeyListener: FC<{ riderFieldName: LocalStorageRiderFields }> = ({
  riderFieldName,
}): JSX.Element => {
  const data = useSelector((state: RootState) => state[riderFieldName]);
  const currentRiderId = useSelector(getCurrentRiderId);

  useEffectNotFirstRender(() => {
    if (!currentRiderId) return;

    const riderLocalStorageKey = getRiderStorageKey(currentRiderId);
    const actualRiderData: StoredRiderData = getLocalStorageItem(riderLocalStorageKey) ?? {};

    updateLocalStorageItem(riderLocalStorageKey, {
      ...actualRiderData,
      [riderFieldName]: data,
    });
  }, [data]);

  return <></>;
};

//

// TODO save all key in same object and add encryption
const StorageKeysListener: FC = (): JSX.Element => {
  return (
    <>
      {localStorageAppFields?.map(key => (
        <StorageAppKeyListener key={key} storageKey={key} />
      ))}
      {localStorageRiderFields?.map(fieldsName => (
        <StorageRiderKeyListener key={fieldsName} riderFieldName={fieldsName} />
      ))}
    </>
  );
};

//

export default StorageKeysListener;
