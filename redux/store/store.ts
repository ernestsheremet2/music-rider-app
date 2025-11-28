import { combineReducers, configureStore } from '@reduxjs/toolkit';
import appStateSlice from '@/redux/slices/app-state-slice';
import groupInfoSlice from '@/redux/slices/group-info-slice';
import monitorsSlice from '@/redux/slices/monitors-slice';
import musiciansSlice from '@/redux/slices/musicians-slice';
import riderSlice from '@/redux/slices/rider-slice';
import userSlice from '@/redux/slices/user-slice';
import { getStoredState } from '@/feature/storage/get-stored-state';
import { API } from '../api/api';
import dynamicAppStateSlice from '@/redux/slices/dynamic-app-state-slice';

export const rootReducer = combineReducers({
  [API.reducerPath]: API.reducer,
  user: userSlice.reducer,
  appState: appStateSlice.reducer,
  dynamicAppState: dynamicAppStateSlice.reducer,
  // -------------------
  groupInfo: groupInfoSlice.reducer,
  musicians: musiciansSlice.reducer,
  monitors: monitorsSlice.reducer,
  rider: riderSlice.reducer,
});

export const setupStore = () =>
  configureStore({
    reducer: rootReducer,
    preloadedState: getStoredState(),
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(API.middleware),
  });

//

const store = setupStore();

// store.subscribe(() => {1
//   const curState = store.getState();
//   // saveState(curState);
//   console.log(curState.rider);
// });

export default store;
