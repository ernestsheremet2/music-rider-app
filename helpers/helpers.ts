import { SlugKey } from '@/data/old-structure/slugs';

// NO STORE!
// or set all array equipment inRider empty to []
export const getIsChainKeyObject = (key: SlugKey) =>
  (['equipment', 'instrument'] as SlugKey[]).includes(key);

export const toggleElementInArray = <T>(arr: T[], val: T): T[] =>
  arr.includes(val) ? arr.filter(el => el !== val) : [...arr, val];

export const patchObject = <T extends Record<string, unknown>>(targetObject: T, obj: Partial<T>): T => {
  Object.keys(obj).forEach(function (key) {
    // delete property if set to undefined or null
    if (undefined === obj[key] || null === obj[key]) {
      delete targetObject[key];
    }

    // property value is object, so recurse
    else if ('object' === typeof obj[key] && !Array.isArray(obj[key])) {
      // target property not object, overwrite with empty object
      if (!('object' === typeof targetObject[key] && !Array.isArray(targetObject[key]))) {
        targetObject[key] = {};
      }

      // recurse
      patchObject(targetObject[key], obj[key]);
    }

    // set target property to update property
    else {
      targetObject[key] = obj[key];
    }
  });

  return targetObject;
}

export function removeDuplicates<T = string | number>(arr: T[]): T[] {
  return [...new Set(arr)];
}
