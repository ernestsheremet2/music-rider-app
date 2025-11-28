import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { patchObject } from '@/helpers/helpers';
import { appSliceInitialStates } from '@/redux/slices/initial-states';
import { PartialDeep } from 'type-fest';

const name = 'appState' as const;
type InitialState = (typeof appSliceInitialStates)[typeof name];

const appStateSlice = createSlice({
  name,
  initialState: appSliceInitialStates[name],
  reducers: {
    updateAppState(state, action: PayloadAction<PartialDeep<InitialState>>) {
      patchObject(state, action.payload);
    },
    updateCurrentRiderId(state, action: PayloadAction<string>) {
      patchObject(state, {
        currentRiderId: action.payload,
      });
    },
    updateInstrumentsPageSetting(
      state,
      action: PayloadAction<Partial<InitialState['setting']['pageInstrument']>>,
    ) {
      return patchObject(state, {
        setting: {
          pageInstrument: action.payload,
        },
      });
    },
    resetAppStateState: () => appSliceInitialStates[name],
  },
});

export const {
  updateAppState,
  updateCurrentRiderId,
  updateInstrumentsPageSetting,
  resetAppStateState,
} = appStateSlice.actions;

export default appStateSlice;
