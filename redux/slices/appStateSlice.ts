import { createSlice } from '@reduxjs/toolkit';
import { patchObject } from '@/helpers/helpers';
import { PathProps } from '@/types/route-types';
import { appSliceInitialStates } from '@/redux/slices/initial-states';

type InitialState = (typeof appSliceInitialStates)['appState'];

const appStateSlice = createSlice({
  name: 'appState',
  initialState: appSliceInitialStates['appState'],
  reducers: {
    updateAppState(
      state,
      action: {
        payload: Partial<InitialState>;
      },
    ) {
      return patchObject(state, action.payload);
    },
    updatePageProps(
      state,
      action: {
        payload: PathProps;
      },
    ) {
      return patchObject(state, {
        currentPageProps: action.payload,
      });
    },
    updateCurrentRiderId(
      state,
      action: {
        payload: string;
      },
    ) {
      return patchObject(state, {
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
    updateModalsSetting(
      state,
      action: {
        payload: Partial<InitialState['setting']['modals']>;
      },
    ) {
      return patchObject(state, {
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
