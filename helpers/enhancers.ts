import { getEqInBDById } from '@/data/old-structure/main-bd';
import { EnhancedRiderChain, type MonitorLine, RiderChain } from '@/types/old_types';
import { getMonitorsByIds, getMusiciansByIds } from '@/helpers/getters';

/**
 * temporary BE part is here
 * @param chain
 */

export const enhanceRiderChain = (chain: RiderChain): EnhancedRiderChain => ({
  ...chain,
  musicians: getMusiciansByIds(chain?.musicianIds),
  monitors: getMonitorsByIds(chain?.monitorIds),
});

export const enhanceRiderState = (rider: RiderChain[]): EnhancedRiderChain[] =>
  rider.map(l => enhanceRiderChain(l));

//

export const enhanceMonitorLine = (line: MonitorLine): MonitorLine => ({
  ...line,
  ...(line.equipmentId
    ? {
        equipment: getEqInBDById(line.equipmentId),
      }
    : {}),
});

export const enhanceMonitors = (monitors: MonitorLine[]) =>
  monitors.map(m => enhanceMonitorLine(m));
