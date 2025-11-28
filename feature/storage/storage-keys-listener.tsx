'use client';

import React, { FC, JSX } from 'react';
import { useSelector } from 'react-redux';
import { useEffectNotFirstRender } from '@/hooks/use-effect-not-first-render';
import { getLocalStorageItem, updateLocalStorageItem } from '@/redux/helpers/storage-helpers';
import { getCurrentRiderId } from '@/redux/selectors/app-state-selectors';
import {
  getRiderStorageKey,
  LocalStorageKeys,


} from '@/feature/storage/const';
import {
  AppFields,
  RiderFields,
  RootState,
  StoredRiderData,
} from '@/redux/store/type';
import { appFields, riderFields } from '@/redux/store/consts';

//

const StorageAppKeyListener: FC<{ storageKey: AppFields }> = ({ storageKey }): JSX.Element => {
  const data = useSelector((state: RootState) => state[storageKey]);

  useEffectNotFirstRender(() => {
    updateLocalStorageItem(storageKey, data);
  }, [data]);

  return <></>;
};

//

const StorageRiderKeyListener: FC<{ riderFieldName: RiderFields }> = ({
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
      {appFields?.map(key => (
        <StorageAppKeyListener key={key} storageKey={key} />
      ))}
      {riderFields?.map(fieldsName => (
        <StorageRiderKeyListener key={fieldsName} riderFieldName={fieldsName} />
      ))}
    </>
  );
};

//

export default StorageKeysListener;
