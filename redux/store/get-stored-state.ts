import { clearLocalStorageItem, getLocalStorageItem, type StorageKey } from '@/redux/helpers/storage-helpers';
import type { RootState } from '@/redux/store/store';

export const getStoredState = (keys: StorageKey[]): Partial<RootState> => {
  const result: Partial<Record<StorageKey, any>> = {};

  // TODO: if key not preset - prevent loading wrong state to store
  keys.map(key => (result[key] = getLocalStorageItem(key, [])));

  return result;
};

export const clearStoredState = (keys: StorageKey[]): void => {
  keys.map(key => clearLocalStorageItem(key));
}
