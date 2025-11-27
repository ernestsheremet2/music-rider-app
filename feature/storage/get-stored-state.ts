import { clearLocalStorageItem, getLocalStorageItem } from '@/redux/helpers/storage-helpers';
import { getRiderStorageKey } from '@/feature/storage/const';
import { appSliceInitialStates } from '@/redux/slices/initial-states';
import { RiderFields, RootState, StoredRiderData } from '@/redux/store/type';
import { appFields } from '@/redux/store/consts';
import { patchObject } from '@/helpers/helpers';
import { cloneDeep } from 'es-toolkit';

export const getStoredState = (): Partial<RootState> => {
  const result: Partial<RootState> = {};

  appFields.map(fieldName => {
    const fieldData = getLocalStorageItem(fieldName);

    if (!fieldData) return;

    result[fieldName] = patchObject(cloneDeep(appSliceInitialStates[fieldName]), fieldData); // lost fieldData unique fields
  });

  const savedRiderId = result.appState?.currentRiderId;

  if (!savedRiderId) return result;

  const savedRiderData: StoredRiderData = getLocalStorageItem(getRiderStorageKey(savedRiderId));

  if (!savedRiderData) {
    throw new Error('Saved rider data not found');
  }

  return {
    ...result,
    ...savedRiderData,
  };
};

export const clearStoredState = (keys: RiderFields[]): void => {
  keys.map(key => clearLocalStorageItem(key));
};
