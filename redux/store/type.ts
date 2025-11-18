import { rootReducer, setupStore } from '@/redux/store/store';
import { appFields, riderFields } from '@/redux/store/consts';

export type RootState = ReturnType<typeof rootReducer>;
export type RootStateField = keyof RootState;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];

//

export type RiderFields = (typeof riderFields)[number];
export type AppFields = (typeof appFields)[number];
export type StoredRiderData = Pick<RootState, RiderFields>;
