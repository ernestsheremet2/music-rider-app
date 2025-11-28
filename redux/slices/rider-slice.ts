import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { riderInitialState } from '@/data/rider-initial-state';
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
    addChain(state, action: PayloadAction<RiderChain>) {
      return [...state, action.payload];
    },
    deleteChain(state, action: PayloadAction<IdType>) {
      const id = action.payload;
      return [...state].filter(ch => ch.id !== id);
    },
    changeMusician(
      state,
      action: PayloadAction<{
        chainId: IdType;
        newMusicianIds: IdType[];
      }>,
    ) {
      const { chainId, newMusicianIds } = action.payload;

      return state.map(ch => {
        if (ch.id !== chainId) return ch;

        return { ...ch, musicianIds: newMusicianIds };
      });
    },
    changeMonitors(
      state,
      action: PayloadAction<{
        chainId: IdType;
        newMonitorsIds: IdType[];
      }>,
    ) {
      const { chainId, newMonitorsIds } = action.payload;

      return state.map(ch => {
        if (ch.id !== chainId) return ch;

        return { ...ch, monitorIds: newMonitorsIds };
      });
    },
    changeEquipment(
      state,
      action: PayloadAction<{
        chainId: IdType;
        equipmentSlug: keyof typeof slugs;
        newEquipment: EquipmentItem;
        index?: number;
      }>,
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
      action: PayloadAction<{
        chainId: IdType;
        name: string;
      }>,
    ) {
      const { chainId, name } = action.payload;

      return state.map(ch => {
        if (ch.id !== chainId) return ch;

        return { ...ch, instrument: { ...ch.instrument, name: [name] } };
      });
    },
    changeIsActive(
      state,
      action: PayloadAction<{
        chainId: IdType;
        isActive: boolean;
      }>,
    ) {
      const { chainId, isActive } = action.payload;

      return state.map(ch => {
        if (ch.id !== chainId) return ch;

        return { ...ch, isActive };
      });
    },
    setRiderState: (state, action: PayloadAction<RiderChain[]>) => {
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
