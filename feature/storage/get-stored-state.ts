import { clearLocalStorageItem, getLocalStorageItem } from '@/redux/helpers/storage-helpers';
import { RootState } from '@/redux/store/store';
import {
  getRiderStorageKey,
  localStorageAppFields,
  LocalStorageRiderFields,
  StoredRiderData,
} from '@/feature/storage/const';

export const getStoredState = (): Partial<RootState> => {
  const result: Partial<RootState> = {};

  localStorageAppFields.map(fieldName => {
    const fieldData = getLocalStorageItem(fieldName);

    if (!fieldData) return;

    result[fieldName] = fieldData;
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

export const clearStoredState = (keys: LocalStorageRiderFields[]): void => {
  keys.map(key => clearLocalStorageItem(key));
};
