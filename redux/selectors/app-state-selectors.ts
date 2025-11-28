import { RootState } from '@/redux/store/type';

export const getAppState = (state: RootState) => state.appState;
export const getCurrentRiderId = (state: RootState) => state.appState.currentRiderId;
export const getLastUpdateCheck = (state: RootState) => state.appState.lastUpdateCheck;
export const getAppSettings = (state: RootState) => state.appState.setting;
