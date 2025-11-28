import { combineReducers, configureStore } from '@reduxjs/toolkit';
import appStateSlice from '@/redux/slices/app-state-slice';
import groupInfoSlice from '@/redux/slices/groupInfoSlice';
import monitorsSlice from '@/redux/slices/monitorsSlice';
import musiciansSlice from '@/redux/slices/musiciansSlice';
import riderSlice from '@/redux/slices/riderSlice';
import userSlice from '@/redux/slices/userSlice';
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
