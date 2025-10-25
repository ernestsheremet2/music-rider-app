import { getEqInBDById } from 'src/data/mainBD';
import { EnhancedRiderChain, type MonitorLine, RiderChain } from 'src/data/types';
import { getMonitorsByIds, getMusiciansByIds } from 'src/helpers/getters';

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

export const enhanceMonitorLine = (line: MonitorLine) => ({
  ...line,
  equipment: getEqInBDById(line.equipmentId),
})

export const enhanceMonitors = (monitors: MonitorLine[]) =>
  monitors.map(m => enhanceMonitorLine(m));
