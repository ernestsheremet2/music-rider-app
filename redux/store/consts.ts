import { RootStateField } from '@/redux/store/type';

// TODO: move this file to LocalStorage context folder??

export const riderFields = [
  'groupInfo',
  'musicians',
  'monitors',
  'rider',
] as const satisfies RootStateField[];

// don't store dynamicAppState in LocalStorage
export const appFields = ['appState'] as const satisfies RootStateField[];
