import { RiderChain } from '@/types/old_types';

export const slugs = {
  musicianIds: 'musicianIds',
  instrument: 'instrument',
  equipment: 'equipment',
  microphones: 'microphones', // incorrect naming
  stands: 'stands',
  connect: 'connect',
  extensions: 'extensions',
  monitorIds: 'monitorIds',
  monitors: 'monitors',
} satisfies Partial<Record<keyof RiderChain, keyof RiderChain>>

export type SlugKey = keyof typeof slugs;
