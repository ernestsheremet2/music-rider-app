import { SlugKey } from '@/data/old-structure/slugs';
import { PartialDeep } from 'type-fest';
import { isPlainObject } from 'es-toolkit';

type PlainObject = Record<string, unknown>;

// NO STORE!
// or set all array equipment inRider empty to []
export const getIsChainKeyObject = (key: SlugKey) =>
  (['equipment', 'instrument'] as SlugKey[]).includes(key);

export const toggleElementInArray = <T>(arr: T[], val: T): T[] =>
  arr.includes(val) ? arr.filter(el => el !== val) : [...arr, val];

// if (isNil(obj[key])) {
//   delete targetObject[key];
//
// } else

export const patchObject = <T extends PlainObject, K extends keyof T>(
  targetObject: T,
  sourceObject: PartialDeep<T>,
): T => {
  (Object.keys(sourceObject) as K[]).forEach(key => {
    const sourceValue = (sourceObject as Record<K, unknown>)[key];

    if (isPlainObject(sourceValue)) {
      if (!isPlainObject(targetObject[key])) {
        targetObject[key] = {} as T[K];
      }

      patchObject(targetObject[key] as PlainObject, sourceValue);
    } else {
      targetObject[key] = sourceValue as T[K];
    }
  });

  return targetObject;
};

export function removeDuplicates<T = string | number>(arr: T[]): T[] {
  return [...new Set(arr)];
}
