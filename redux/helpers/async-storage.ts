import { storedStateKeys } from '@/redux/store/store';

export type StorageKey = (typeof storedStateKeys)[number];
export type StorageValue = string | object | [];

export const getSecureStorageItem = <TValue extends StorageValue>(
  key: StorageKey,
  initialValue?: TValue,
) => {
  try {
    if (typeof window === 'undefined') {
      return initialValue; // ?? undefined
    }

    const storageData = localStorage.getItem(key);

    if (!storageData) {
      return initialValue;
    }

    if (storageData.startsWith('{') || storageData.startsWith('[')) {
      return JSON.parse(storageData);
    }
    return storageData;
  } catch (err) {
    console.log(err);
    // return initialValue; // ?? need this?
  }
};

export const updateSecureStorageItem = <TValue extends StorageValue>(
  key: StorageKey,
  value: TValue,
) => {
  try {
    if (typeof window === 'undefined') {
      return value; // ?? undefined
    }

    const storageData = typeof value === 'string' ? value : JSON.stringify(value);

    localStorage.setItem(key, storageData);
    return value;
  } catch (err) {
    console.log(err);
    // return value; // ?? need this?
  }
};

export const clearSecureStorageItem = (key: StorageKey) => {
  try {
    if (typeof window === 'undefined') {
      return;
    }

    localStorage.removeItem(key);
  } catch (err) {
    console.log(err);
  }
};
