export enum LocalStorageKeys {
  RIDER_PREFIX = 'rider_',
}

//

export const getRiderStorageKey = (riderId: string): string => `${LocalStorageKeys.RIDER_PREFIX}_${riderId}`;
