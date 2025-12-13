import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { patchObject } from '@/helpers/helpers';
import { PathProps } from '@/types/route-types';
import { appSliceInitialStates, ScreenType } from '@/redux/slices/initial-states';
import { PartialDeep } from 'type-fest';

const name = 'dynamicAppState' as const;
type InitialState = (typeof appSliceInitialStates)[typeof name];

const dynamicAppStateSlice = createSlice({
  name,
  initialState: appSliceInitialStates[name],
  reducers: {
    updateDynamicAppState(state, action: PayloadAction<PartialDeep<InitialState>>) {
      patchObject(state, action.payload);
    },
    updatePageProps(state, action: PayloadAction<PathProps>) {
      patchObject(state, {
        currentPageProps: action.payload,
      });
    },
    updateModalsSetting(state, action: PayloadAction<Partial<InitialState['modals']>>) {
      patchObject(state, {
        modals: action.payload,
      });
    },
    setScreenType(state, action: PayloadAction<ScreenType>) {
      return {
        ...state,
        screenType: action.payload,
      };
    },
    resetDynamicAppStateState: () => appSliceInitialStates[name],
  },
});

export const {
  updateDynamicAppState,
  updatePageProps,
  updateModalsSetting,
  setScreenType,
  resetDynamicAppStateState,
} = dynamicAppStateSlice.actions;

export default dynamicAppStateSlice;
