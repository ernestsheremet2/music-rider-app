import { useDispatch } from 'react-redux';
import { EnhancedRiderChain, IdType } from '@/types/old_types';
import { entityRelationsBuilder } from '@/helpers/entity-relations';
import { changeMonitors } from '@/redux/slices/rider-slice';
import { removeDuplicates } from '@/helpers/helpers';
import { deleteMonitorLine } from '@/redux/slices/monitors-slice';

export const useMonitorService = (riderState: EnhancedRiderChain[], monitorId: IdType) => {
  const dispatch = useDispatch();

  const { findChainsInRider, getChainsByIds } = entityRelationsBuilder({
    riderState,
    onlyActiveChains: true,
  });

  //

  const setMonitorsToNewChains = (chainsIds: IdType[]) => {
    const newMonitorChains: EnhancedRiderChain[] = getChainsByIds(chainsIds); // not updated state after deleting, think about it

    newMonitorChains.map(chain => {
      dispatch(
        changeMonitors({
          chainId: chain.id,
          newMonitorsIds: removeDuplicates([...(chain.monitorIds || []), monitorId]),
        }),
      );
    });
  };

  const unsetMonitorsFromCurrentActiveChains = () => {
    const chains = findChainsInRider('monitorIds', monitorId);

    deleteCurrentMonitor(chains);
  };

  const handlerDeleteMonitor = () => {
    unsetMonitorsFromAllChains();

    dispatch(deleteMonitorLine({ id: monitorId }));
  };

  // PRIVATE

  const unsetMonitorsFromAllChains = () => {
    const { findChainsInRider } = entityRelationsBuilder({ riderState });
    const chains = findChainsInRider('monitorIds', monitorId);

    deleteCurrentMonitor(chains);
  };

  const deleteCurrentMonitor = (chains: EnhancedRiderChain[]) => {
    chains.map(ch => {
      dispatch(
        changeMonitors({
          chainId: ch.id,
          newMonitorsIds: ch.monitorIds?.filter(id => id !== monitorId) ?? [],
        }),
      );
    });
  };

  return {
    setMonitorsToNewChains,
    unsetMonitorsFromCurrentActiveChains,
    handlerDeleteMonitor,
  };
};
