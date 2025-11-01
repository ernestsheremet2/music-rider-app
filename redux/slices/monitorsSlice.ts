import { createSlice } from '@reduxjs/toolkit';
import { monitorsInitial } from '@/data/old-structure/monitorsInitial';
import { IdType, MonitorLine } from '@/types/old_types';

const monitorsSlice = createSlice({
  name: 'monitors',
  initialState: monitorsInitial,
  reducers: {
    setMonitorNameById(
      state,
      action: {
        payload: {
          id: IdType;
          customName: string;
        };
      },
    ) {
      const { id, customName } = action.payload;

      return state.map(m => (m.id !== id ? m : { ...m, customName }));
    },
    setMonitorEquipment(
      state,
      action: {
        payload: {
          monitorId: IdType;
          equipmentId: IdType;
        };
      },
    ) {
      const { monitorId, equipmentId } = action.payload;

      return state.map(m => (m.id !== monitorId ? m : { ...m, equipmentId }));
    },
    addMonitorLine(
      state,
      action: {
        payload: {
          id: IdType;
        };
      },
    ) {
      const { id } = action.payload;

      return [...state, { id }];
    },
    deleteMonitorLine(
      state,
      action: {
        payload: {
          id: IdType;
        };
      },
    ) {
      const { id } = action.payload;

      return state.filter(m => m.id !== id);
    },
    setMonitorsState: (state, action: { payload: MonitorLine[] }) => {
      return action.payload;
    },
    resetMonitorsState: () => monitorsInitial,
  },
});

export const {
  setMonitorNameById,
  setMonitorEquipment,
  addMonitorLine,
  deleteMonitorLine,
  setMonitorsState,
  resetMonitorsState,
} = monitorsSlice.actions;

export default monitorsSlice;
