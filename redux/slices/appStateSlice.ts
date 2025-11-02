import { createSlice } from '@reduxjs/toolkit';
import { patchObject } from '@/helpers/helpers';
import { PathProps } from '@/types/route-types';
import { AppPaths } from '@/global/routes';

const initialState = {
  currentPageProps: {
    ...AppPaths.main,
  } as PathProps,
  // currentGroupId: undefined as string | undefined,
  currentRiderId: undefined as string | undefined,
  //---------------
  setting: {
    screens: {
      // [InfoRoutes.INSTRUMENTS]: {
      //   hideNotActive: true as boolean,
      //   hideWithoutMusicians: false as boolean,
      // },
    },
    modals: {
      openedModalName: '',
      // [InstrumentChainTabsRoutes.EDIT_INSTR_CHAIN]: {
      //   isOptimizedView: false,
      // },
    },
  },
} as const;

const appStateSlice = createSlice({
  name: 'appState',
  initialState,
  reducers: {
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
    updateInstrumentsPageSetting(
      state,
      action: {
        payload: Partial<typeof initialState.setting.screens>;
      },
    ) {
      return patchObject(state, {
        setting: {
          screens: action.payload,
        },
      });
    },
    updateModalsSetting(
      state,
      action: {
        payload: Partial<typeof initialState.setting.modals>;
      },
    ) {
      return patchObject(state, {
        setting: {
          modals: action.payload,
        },
      });
    },
    resetAppStateState: () => initialState,
  },
});

export const {
  updatePageProps,
  updateCurrentRiderId,
  updateInstrumentsPageSetting,
  updateModalsSetting,
  resetAppStateState,
} = appStateSlice.actions;

export default appStateSlice;
