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
    // updateSettings(state, action) {
    //   return patchObject(state, {
    //     setting: {
    //       screens: {
    //         [InfoRoutes.INSTRUMENTS]: {
    //           hideNotActiveElem: action.payload,
    //         }
    //       },
    //     }
    //   })
    // },
    // updateInstrumentsPageSetting(
    //   state,
    //   action: {
    //     payload: Partial<typeof initialState.setting.screens>;
    //   },
    // ) {
    //   return patchObject(state, {
    //     setting: {
    //       screens: action.payload,
    //     },
    //   });
    // },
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
  updateModalsSetting,
  resetAppStateState,
} = appStateSlice.actions;

export default appStateSlice;
