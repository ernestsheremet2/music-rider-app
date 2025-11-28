import {createSlice, PayloadAction} from '@reduxjs/toolkit';

import { RootState } from '@/redux/store/type';

const initialState = {
  email: 'err',
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<typeof initialState>) {
      return {...action.payload};
    },
    logOut() {
      return {...initialState};
    },
    resetUserState: () => initialState,
  }
})

export const { setUser, logOut, resetUserState } = userSlice.actions;
export const getUser = (state: RootState) => state.user;

export default userSlice;
