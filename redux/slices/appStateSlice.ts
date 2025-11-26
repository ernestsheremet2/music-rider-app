import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { patchObject } from '@/helpers/helpers';
import { PathProps } from '@/types/route-types';
import { appSliceInitialStates } from '@/redux/slices/initial-states';
import { PartialDeep } from 'type-fest';

type InitialState = (typeof appSliceInitialStates)['appState'];

const appStateSlice = createSlice({
  name: 'appState',
  initialState: appSliceInitialStates['appState'],
  reducers: {
    updateAppState(state, action: PayloadAction<PartialDeep<InitialState>>) {
      patchObject(state, action.payload);
    },
    updatePageProps(state, action: PayloadAction<PathProps>) {
      patchObject(state, {
        currentPageProps: action.payload,
      });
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
    updateModalsSetting(state, action: PayloadAction<Partial<InitialState['setting']['modals']>>) {
      patchObject(state, {
        setting: {
          modals: action.payload,
        },
      });
    },
    resetAppStateState: () => appSliceInitialStates['appState'],
  },
});

export const {
  updateAppState,
  updatePageProps,
  updateCurrentRiderId,
  updateInstrumentsPageSetting,
  updateModalsSetting,
  resetAppStateState,
} = appStateSlice.actions;

export default appStateSlice;
