import { type RootState, RootStateField } from '@/redux/store/store';

export enum LocalStorageKeys {
  RIDER_PREFIX = 'rider_',
}

export const localStorageRiderFields = [
  'groupInfo',
  'musicians',
  'monitors',
  'rider',
] as const satisfies RootStateField[];

export const localStorageAppFields = ['appState'] as const satisfies RootStateField[];

export type LocalStorageRiderFields = (typeof localStorageRiderFields)[number];
export type LocalStorageAppFields = (typeof localStorageAppFields)[number];

export type StoredRiderData = Pick<RootState, LocalStorageRiderFields>;

//

export const getRiderStorageKey = (riderId: string): string => `${LocalStorageKeys.RIDER_PREFIX}_${riderId}`;
