import { RootState } from '@/redux/store/store';

export const getAppState = (state: RootState) => state.appState;

export const getCurrentPageProps = (state: RootState) => state.appState.currentPageProps;
export const getCurrentRiderId = (state: RootState) => state.appState.currentRiderId;

export const getAppSettings = (state: RootState) => state.appState.setting;
export const getOpenedModalName = (state: RootState) => state.appState.setting.modals.openedModalName;
