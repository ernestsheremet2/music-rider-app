import { RootState } from '@/redux/store/type';

export const getAppState = (state: RootState) => state.appState;

export const getCurrentPageProps = (state: RootState) => state.appState.currentPageProps;
export const getCurrentRiderId = (state: RootState) => state.appState.currentRiderId;

export const getIsOnline = (state: RootState) => state.appState.isOnline;
export const getLastUpdateCheck = (state: RootState) => state.appState.lastUpdateCheck;

export const getAppSettings = (state: RootState) => state.appState.setting;
export const getCurrentModal = (state: RootState) => state.appState.setting.modals;
export const getTriggerCloseModal = (state: RootState) => state.appState.setting.modals?.triggerClose;
