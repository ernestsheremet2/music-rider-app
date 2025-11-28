import { useDispatch } from 'react-redux';
import { EnhancedRiderChain, IdType } from '@/types/old_types';
import { entityRelationsBuilder } from '@/helpers/entity-relations';
import { changeMusician } from '@/redux/slices/rider-slice';
import { removeDuplicates } from '@/helpers/helpers';
import { deleteMusician } from '@/redux/slices/musicians-slice';

export const useMusicianService = (riderState: EnhancedRiderChain[], musicianId: IdType) => {
  const dispatch = useDispatch();

  const { findChainsInRider, getChainsByIds } = entityRelationsBuilder({
    riderState,
    onlyActiveChains: true,
  });

  //

  const setMusicianToNewChains = (chainsIds: IdType[]) => {
    const newMusicianChains: EnhancedRiderChain[] = getChainsByIds(chainsIds); // not updated state after deleting, think about it

    newMusicianChains.map(chain => {
      dispatch(
        changeMusician({
          chainId: chain.id,
          newMusicianIds: removeDuplicates([...(chain.musicianIds || []), musicianId]),
        }),
      );
    });
  };

  const unsetMusicianFromCurrentActiveChains = () => {
    const chains = findChainsInRider('musicianIds', musicianId);

    deleteCurrentMusician(chains);
  };

  const handlerDeleteMusician = () => {
    unsetMusicianFromAllChains();

    dispatch(deleteMusician(musicianId));
  };

  // PRIVATE

  const unsetMusicianFromAllChains = () => {
    const { findChainsInRider } = entityRelationsBuilder({ riderState });
    const chains = findChainsInRider('musicianIds', musicianId);

    deleteCurrentMusician(chains);
  };

  const deleteCurrentMusician = (chains: EnhancedRiderChain[]) => {
    chains.map(chain => {
      dispatch(
        changeMusician({
          chainId: chain.id,
          newMusicianIds: chain.musicianIds?.filter(id => id !== musicianId) ?? [],
        }),
      );
    });
  };

  return {
    setMusicianToNewChains,
    handlerDeleteMusician,
    unsetMusicianFromCurrentActiveChains,
  };
};
