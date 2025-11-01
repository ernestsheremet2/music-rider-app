export type StorageValue = string | object | [];

export const getLocalStorageItem = <TValue extends StorageValue>(
  key: string,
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

export const updateLocalStorageItem = <TValue extends StorageValue>(key: string, value: TValue) => {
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

export const clearLocalStorageItem = (key: string) => {
  try {
    if (typeof window === 'undefined') {
      return;
    }

    localStorage.removeItem(key);
  } catch (err) {
    console.log(err);
  }
};

export const getAllStorageKeys = (): string[] | undefined => {
  try {
    if (typeof window === 'undefined') {
      return;
    }

    return Object.keys(localStorage);
  } catch (err) {
    console.log(err);
  }
};
