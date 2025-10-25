import { SlugKey } from '@/data/old-structure/slugs';
import { tags, TagsKey } from '@/data/old-structure/tags';
import {
  EnhancedRiderChain,
  EquipmentItemInRider,
  GroupMember,
  IdType,
  MonitorLine,
  RiderChain,
} from '@/types/old_types';
import { enhanceRiderState } from '@/helpers/enhancers';
import { locale } from '@/helpers/locale';
import store from '@/redux/store/store';
import { t } from 'i18next';
import { eCount } from '@/helpers/BD_helpers';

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

          return { ...fe, count: eCount(fe.count) + eCount(e.count) }; // undefined = 1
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
          // 'monitors', // have no tags
        ] satisfies (keyof RiderChain)[]
      ).map(key =>
        Array.isArray(chain[key])
          ? (chain[key] as EquipmentItemInRider[])?.map(e => checkEquipments(e))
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
    return actualRiderState.flatMap(chain => {
      const isInclude =
        !!chain?.[key] && Array.isArray(chain[key])
          ? chain[key] // as EquipmentItemInRider[] | MonitorLine[] | IdType[]
              ?.map(v => (v as EquipmentItemInRider | MonitorLine)?.id || v)
              .includes(id)
          : (chain[key] as EquipmentItemInRider)?.id === id;

      return isInclude && !chain.instrument?.tags?.includes(tags.mixer) ? chain : [];
    });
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

  const getChainByInstrumentId = (id: IdType): EnhancedRiderChain => {
    const chain = findChainsInRider('instrument', id).at(0);

    if (!chain) {
      throw new Error(`Chain with id=${id} not found`);
    }

    return chain;
  };

  const getMusiciansByInstrumentId = (id: IdType): GroupMember[] =>
    findChainsInRider('instrument', id).flatMap(ch => ch?.musicians ?? []);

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
    m?.customName || getInstrumentLabelsByMonitorId(m.id) || `(${t('emptyLine')})`;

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
