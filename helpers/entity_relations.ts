import { SlugKey } from 'src/data/slugs';
import { tags, TagsKey } from 'src/data/tags';
import { txts } from 'src/data/txts';
import {
  EnhancedRiderChain,
  EquipmentItemInRider,
  GroupMember,
  IdType,
  MonitorLine,
  RiderChain,
} from 'src/data/types';
import { enhanceRiderState } from 'src/helpers/enhancers';
import { locale } from 'src/helpers/locale';
import store from 'src/redux/store/store';

export const entityRelationsBuilder = ({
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

  const findEquipmentsGyTags = (
    tags: TagsKey[],
    excludeTags?: TagsKey[],
  ): EquipmentItemInRider[] => {
    let result = [] as EquipmentItemInRider[];

    const addEquipment = (e: EquipmentItemInRider) => {
      let isFound = false;

      const newResult = result.map(fe => {
        if (fe.id === e.id) {
          isFound = true;

          return { ...fe, count: fe.count + e.count };
        } else {
          return fe;
        }
      });

      if (isFound) {
        result = newResult;
      } else {
        result.push(e);
      }
    };

    const checkEquipments = (e: EquipmentItemInRider) => {
      if (
        e?.tags?.find(eTag => tags.includes(eTag)) &&
        !e?.tags?.find(eTag => excludeTags?.includes(eTag))
      ) {
        addEquipment(e);
      }
    };

    const checkChain = (chain: EnhancedRiderChain) => {
      (
        [
          'instrument',
          'equipment',
          'microphones',
          'stands',
          'connect',
          'extensions',
          'monitors',
        ] satisfies (keyof RiderChain)[]
      ).map(key =>
        Array.isArray(chain[key])
          ? (chain[key] as EquipmentItemInRider[] | MonitorLine[])?.map(e => checkEquipments(e))
          : checkEquipments(chain[key] as EquipmentItemInRider),
      );
    };

    actualRiderState.map(chain => {
      checkChain(chain);

      if (chain.nested?.length) {
        chain.nested.map(nested => checkChain(nested));
      }
    });

    return result;
  };

  const findChainsInRider = (key: SlugKey, id: IdType): EnhancedRiderChain[] => {
    return actualRiderState
      .map(chain => {
        const isInclude =
          !!chain?.[key] && Array.isArray(chain[key])
            ? (chain[key] as EquipmentItemInRider[] | MonitorLine[] | IdType[])
                ?.map(v => v?.id || v)
                .includes(id)
            : (chain[key] as EquipmentItemInRider)?.id === id;

        return (
          isInclude &&
          !chain.instrument?.tags.includes(tags.mixer) && // remove in future
          chain
        );
      })
      .filter(Boolean);
  };

  const getChainsByIds = (ids: IdType[]) => {
    return actualRiderState.filter(chain => ids.includes(chain.id));
  };

  //

  const getChainsByMusicianId = (id: IdType): RiderChain[] => findChainsInRider('musicianIds', id);

  const getInstrumentsByMusicianId = (id: IdType): EquipmentItemInRider[] =>
    getChainsByMusicianId(id)
      .map(ch => ch?.instrument)
      .filter(Boolean);

  const getInstrumentsLabelByMusicianId = (id: IdType): string =>
    getInstrumentsByMusicianId(id)
      .map(i => locale(i?.name))
      .join(', ');

  const haveMusicianInstrument = (id: IdType): boolean => !!getInstrumentsByMusicianId(id)?.length;

  const getMusiciansByChainIds = (ids: IdType[]) =>
    getChainsByIds(ids)
      .map(ch => ch.musicians)
      .filter(Boolean)
      .flat();

  //

  const getChainsByMonitorId = (id: IdType): RiderChain[] => findChainsInRider('monitors', id);

  const getInstrumentsByMonitorId = (id: IdType): EquipmentItemInRider[] =>
    getChainsByMonitorId(id)
      .map(ch => ch?.instrument)
      .filter(Boolean);

  const getInstrumentLabelsByMonitorId = (id: IdType): string =>
    getInstrumentsByMonitorId(id)
      .map(i => locale(i?.name))
      .join(', ');

  //

  const getChainByInstrumentId = (id: IdType): EnhancedRiderChain =>
    findChainsInRider('instrument', id).at(0);

  const getMusiciansByInstrumentId = (id: IdType): GroupMember[] =>
    findChainsInRider('instrument', id)
      .map(ch => ch?.musicians)
      .flat()
      .filter(Boolean);

  const getMusiciansLabelByInstrumentId = (id: IdType): string =>
    getMusiciansByInstrumentId(id)
      .map(m => m.fullName)
      .join(', ');

  // COMBO

  const getMusiciansByMonitorId = (id: IdType): GroupMember[] => {
    const instruments = getInstrumentsByMonitorId(id);

    return instruments.map(inst => getMusiciansByInstrumentId(inst.id)).flat();
  };

  const getMusiciansLabelNyMonitorId = (id: IdType): string => {
    return getMusiciansByMonitorId(id)
      ?.map(m => m.fullName)
      .join(', ');
  };

  const haveMonitorMusician = (id: IdType): boolean => {
    return !!getMusiciansByMonitorId(id)?.length;
  };

  //

  const generateMonitorTitle = (m: MonitorLine) =>
    m?.customName || getInstrumentLabelsByMonitorId(m.id) || `(${locale(txts.EMPTY_LINE)})`;

  const generateMonitorDescription = (m: MonitorLine) =>
    m?.customName && getInstrumentLabelsByMonitorId(m.id);

  // const generateMonitorDescription = (m: MonitorLine) =>
  //   `${m?.customName ? `${getInstrumentLabelsByMonitorId(m.id)} / ` : ''}${getMusiciansLabelNyMonitorId(m.id)}`;

  //

  return {
    findEquipmentsGyTags,
    findChainsInRider,
    getChainsByIds,

    getChainsByMusicianId,
    getInstrumentsByMusicianId,
    getInstrumentsLabelByMusicianId,
    haveMusicianInstrument,
    getMusiciansByChainIds,

    getChainsByMonitorId,
    getInstrumentsByMonitorId,
    getInstrumentLabelsByMonitorId,
    getChainByInstrumentId,
    getMusiciansByInstrumentId,
    getMusiciansLabelByInstrumentId,

    getMusiciansByMonitorId,
    getMusiciansLabelNyMonitorId,
    haveMonitorMusician,

    generateMonitorTitle,
    generateMonitorDescription,
  };
};
