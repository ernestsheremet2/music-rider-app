import { MonitorLine } from '@/types/old_types';
import { generateID } from '@/helpers/BD_helpers';

export const monitorsInitial: MonitorLine[] = [
  {
    customName: 'Духовые',
    id: generateID(),
    equipmentId: 'mon-floor',
  },
  {
    customName: '',
    id: generateID(),
    equipmentId: 'mon-floor',
  },
  {
    customName: 'Клавишные',
    id: generateID(),
    equipmentId: 'mon-floor',
  },
  {
    customName: '',
    id: generateID(),
    equipmentId: 'mon-inEar',
  },
];
