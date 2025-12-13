import {RootState} from "@/redux/store/type";

export const getDynamicAppState = (state: RootState) => state.dynamicAppState;

export const getCurrentPageProps = (state: RootState) => state.dynamicAppState.currentPageProps;
export const getIsOnline = (state: RootState) => state.dynamicAppState.isOnline;

export const getCurrentModal = (state: RootState) => state.dynamicAppState.modals;
export const getTriggerCloseModal = (state: RootState) => state.dynamicAppState.modals?.triggerClose;

export const getScreenType = (state: RootState) => state.dynamicAppState.screenType;
