import { RootStateField } from '@/redux/store/type';

export const riderFields = [
  'groupInfo',
  'musicians',
  'monitors',
  'rider',
] as const satisfies RootStateField[];

export const appFields = ['appState'] as const satisfies RootStateField[];
