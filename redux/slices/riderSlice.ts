import { createSlice } from '@reduxjs/toolkit';
import { riderInitialState } from '@/data/riderInitialState';
import { slugs } from '@/data/old-structure/slugs';
import {
  EquipmentItem,
  type EquipmentItemInRider,
  GroupMember,
  IdType,
  type RiderChain,
} from '@/types/old_types';
import { getIsChainKeyObject } from '@/helpers/helpers';

const riderSlice = createSlice({
  name: 'rider',
  initialState: riderInitialState,
  reducers: {
    addChain(
      state,
      action: {
        payload: RiderChain;
      },
    ) {
      return [...state, action.payload];
    },
    deleteChain(state, action: { payload: IdType }) {
      const id = action.payload;
      return [...state].filter(ch => ch.id !== id);
    },
    changeMusician(
      state,
      action: {
        payload: {
          chainId: IdType;
          newMusicianIds: IdType[];
        };
      },
    ) {
      const { chainId, newMusicianIds } = action.payload;

      return state.map(ch => {
        if (ch.id !== chainId) return ch;

        return { ...ch, musicianIds: newMusicianIds };
      });
    },
    changeMonitors(
      state,
      action: {
        payload: {
          chainId: IdType;
          newMonitorsIds: IdType[];
        };
      },
    ) {
      const { chainId, newMonitorsIds } = action.payload;

      return state.map(ch => {
        if (ch.id !== chainId) return ch;

        return { ...ch, monitorIds: newMonitorsIds };
      });
    },
    changeEquipment(
      state,
      action: {
        payload: {
          chainId: IdType;
          equipmentSlug: keyof typeof slugs;
          newEquipment: EquipmentItem;
          index?: number;
        };
      },
    ) {
      const { chainId, equipmentSlug, newEquipment, index = 0 } = action.payload;

      return state.map(ch => {
        if (ch.id !== chainId) return ch;

        if (getIsChainKeyObject(equipmentSlug)) {
          return { ...ch, [equipmentSlug]: { ...newEquipment, count: 1 } };
        }

        const eqValues: EquipmentItemInRider[] = [
          ...((ch[equipmentSlug] as EquipmentItem[]) || []),
        ];
        eqValues[index] = { ...newEquipment, count: 1 };

        return { ...ch, [equipmentSlug]: eqValues };
      });
    },
    changeInstrumentName(
      state,
      action: {
        payload: {
          chainId: IdType;
          name: string;
        };
      },
    ) {
      const { chainId, name } = action.payload;

      return state.map(ch => {
        if (ch.id !== chainId) return ch;

        return { ...ch, instrument: { ...ch.instrument, name: [name] } };
      });
    },
    changeIsActive(
      state,
      action: {
        payload: {
          chainId: IdType;
          isActive: boolean;
        };
      },
    ) {
      const { chainId, isActive } = action.payload;

      return state.map(ch => {
        if (ch.id !== chainId) return ch;

        return { ...ch, isActive };
      });
    },
    setRiderState: (state, action: { payload: RiderChain[] }) => {
      return action.payload;
    },
    resetRiderState: () => riderInitialState,
  },
});

export const {
  addChain,
  deleteChain,
  changeMusician,
  changeMonitors,
  changeEquipment,
  changeInstrumentName,
  changeIsActive,
  setRiderState,
  resetRiderState,
} = riderSlice.actions;

export default riderSlice;
