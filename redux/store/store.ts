import { combineReducers, configureStore } from '@reduxjs/toolkit';
import appStateSlice from '@/redux/slices/appStateSlice';
import groupInfoSlice from '@/redux/slices/groupInfoSlice';
import monitorsSlice from '@/redux/slices/monitorsSlice';
import musiciansSlice from '@/redux/slices/musiciansSlice';
import riderSlice from '@/redux/slices/riderSlice';
import userSlice from '@/redux/slices/userSlice';
import { getStoredState } from '@/redux/store/get-stored-state';
import { API } from '../api/api';

const rootReducer = combineReducers({
  [API.reducerPath]: API.reducer,
  user: userSlice.reducer,
  appState: appStateSlice.reducer,
  // -------------------
  groupInfo: groupInfoSlice.reducer,
  musicians: musiciansSlice.reducer,
  monitors: monitorsSlice.reducer,
  rider: riderSlice.reducer,
});

export const storedStateKeys = [
  'groupInfo',
  'musicians',
  'monitors',
  'rider',
] as const satisfies (keyof RootState)[];

const setupStore = () =>
  configureStore({
    reducer: rootReducer,
    preloadedState: getStoredState(storedStateKeys),
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(API.middleware),
  });

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];

const store = setupStore();

// store.subscribe(() => {1
//   const curState = store.getState();
//   // saveState(curState);
//   console.log(curState.rider);
// });

export default store;
