import { icons } from '@/data/old-structure/icons';
import { tags } from '@/data/old-structure/tags';
import {
  type EnhancedRiderChain,
  EquipmentItemInRider,
  GroupMember,
  InputListDataItem,
  ListSectionItem,
  MonitorLine,
  RiderChain,
} from '@/types/old_types';
import { enhanceRiderState } from '@/helpers/enhancers';
import { entityRelationsBuilder } from '@/helpers/entity_relations';
import { getRoleBySlugs } from '@/helpers/getters';
import { locale } from '@/helpers/locale';
import store from '@/redux/store/store';

export const adaptersBuilder = ({
  riderState,
  onlyActiveChains,
  onlyWithMusicians,
}: {
  riderState?: EnhancedRiderChain[];
  onlyActiveChains?: boolean;
  onlyWithMusicians?: boolean;
}) => {
  const actualRiderState = (riderState ?? enhanceRiderState(store.getState().rider))
    .filter(ch => !onlyWithMusicians || !!ch.musicianIds?.length)
    .filter(ch => !onlyActiveChains || !!ch.isActive);

  const {
    getInstrumentsLabelByMusicianId,
    getMusiciansLabelByInstrumentId,
    generateMonitorTitle,
    generateMonitorDescription,
  } = entityRelationsBuilder({
    riderState: actualRiderState,
  });

  const musiciansToListDataAdapter = (arr: GroupMember[]): ListSectionItem[] =>
    arr?.map(m => {
      // TODO paste role on getting from DB
      const roles = getRoleBySlugs(m.roleSlugs)
        ?.filter(Boolean)
        .map(r => locale(r))
        .join(', ');

      return {
        id: m.id,
        title: m.fullName,
        descr: getInstrumentsLabelByMusicianId(m.id),
        avatarUrl: m?.avatarUrl || icons.emptyAvatar,
        rightText: roles,
      };
    });

  const monitorsToListDataAdapter = (arr: MonitorLine[]): ListSectionItem[] =>
    arr?.map((m, i) => {
      return {
        id: m.id,
        title: `${i + 1} ${generateMonitorTitle(m)}`,
        descr: generateMonitorDescription(m) ?? '', // getMusiciansByMonitorId(m.id),
        trumbUrl: m.equipment?.picture || icons.emptyPhoto,
        rightText: locale(m.equipment?.name),
      };
    });

  const equipmentToListDataAdapter = (arr: EquipmentItemInRider[] | undefined): ListSectionItem[] =>
    arr
      ?.map(e => ({
        id: e.id,
        title: locale(e.name) as string,
        descr: e.descr as string,
        trumbUrl: e.picture || icons.emptyPhoto,
      }))
      .filter(Boolean) ?? [];

  const instrumentsToListDataAdapter = (
    arr: EquipmentItemInRider[] | undefined,
  ): ListSectionItem[] =>
    arr?.map(i => ({
      id: i.id,
      title: locale(i.name) as string,
      descr: getMusiciansLabelByInstrumentId(i.id),
      trumbUrl: i.picture || icons.emptyPhoto,
      rightText: '',
    })) ?? [];

  const chainsToDataListAdapter = (chains = actualRiderState): ListSectionItem[] => {
    return chains
      .map(chain => {
        if (!chain.instrument || chain.instrument.tags?.includes(tags.mixer)) return [];

        return {
          id: chain.id,
          title: locale(chain.instrument.name) as string,
          descr: chain.musicians?.map((m: GroupMember) => m.fullName).join(', '),
          trumbUrl: chain.instrument.picture || icons.emptyPhoto,
          // rightText: chain.musicians?.map(m => m.fullName).join(', '),
          is_hidden: !chain.isActive,
        };
      })
      .flat();
  };

  let channelCount = 1;
  const riderToInputListDataAdapter = (): InputListDataItem[] => {
    channelCount = 1;
    return [
      { channel: 'CH', label: 'INSTRUMENT', micType: 'MIC TYPE', stand: 'STANDS' },
      ...actualRiderState
        .map(chain => {
          if (!chain.instrument || chain.instrument.tags?.includes(tags.mixer) || !chain.isActive)
            return;

          return !!chain.nested?.length
            ? chain.nested.map((n: EnhancedRiderChain) => getInputListItemsData(n)).flat()
            : getInputListItemsData(chain);
        })
        .flat(),
    ].filter(Boolean);
  };

  // PRIVATE

  const getInputListItemsData = (chain: RiderChain): InputListDataItem[] => {
    const needToMarkChannel = chain.microphones?.length === 2;

    return (
      chain.microphones?.map((_, index) => ({
        ...chainToInputListDataItemAdapter(chain, index, needToMarkChannel),
        channel: channelCount++,
      })) ?? []
    );
  };

  const chainToInputListDataItemAdapter = (
    chain: RiderChain,
    index: number,
    needToMarkChannel?: boolean,
  ): Omit<InputListDataItem, 'channel'> => {
    const markerMap = ['L', 'R'];

    const marker = needToMarkChannel && markerMap[index];

    return {
      label: [locale(chain.instrument.name), marker].filter(Boolean).join(' '),
      micType: locale(chain.microphones?.at(index)?.name) as string,
      stand: locale(chain.stands?.at(index)?.name) as string,
    };
  };

  //

  return {
    musiciansToListDataAdapter,
    monitorsToListDataAdapter,
    equipmentToListDataAdapter,
    instrumentsToListDataAdapter,
    chainsToDataListAdapter,
    riderToInputListDataAdapter,
  };
};
