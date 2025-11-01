import { createSlice } from '@reduxjs/toolkit';
import { ConstObjectToType } from '@/types/ts-utils';

const groupInfoInitialState = {
  name: 'Group Name',
  logoUrl: '',
} as const;

export type GroupInfo = ConstObjectToType<typeof groupInfoInitialState>;

const groupInfoSlice = createSlice({
  name: 'group_info',
  initialState: groupInfoInitialState as GroupInfo,
  reducers: {
    changeGroupName(state, action: { payload: string }) {
      return { ...state, name: action.payload };
    },
    changeGroupLogo(state, action: { payload: string }) {
      return { ...state, logoUrl: action.payload };
    },
    setGroupInfoState: (state, action: { payload: GroupInfo }) => {
      return action.payload;
    },
    resetGroupInfoState: () => groupInfoInitialState,
  },
});

export const { changeGroupName, changeGroupLogo, setGroupInfoState, resetGroupInfoState } =
  groupInfoSlice.actions;

export default groupInfoSlice;
