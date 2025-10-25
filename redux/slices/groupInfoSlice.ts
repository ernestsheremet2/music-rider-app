import { createSlice } from '@reduxjs/toolkit';

type GroupInfoState = {
  name: string;
  logoUrl: string;
};

const groupInfoInitialState: GroupInfoState = {
  name: 'Другой Ветер',
  logoUrl:
    'https://sheremetrecords.com/musicrider-ionic/img/oPjkxnRZt8Q.jpgsize1280x1280quality96sign3a3704ae1d09ab14343d64293a8e480ctypealbum',
};

const groupInfoSlice = createSlice({
  name: 'group_info',
  initialState: groupInfoInitialState,
  reducers: {
    changeGroupName(state, action: { payload: string }) {
      return { ...state, name: action.payload };
    },
    changeGroupLogo(state, action: { payload: string }) {
      return { ...state, logoUrl: action.payload };
    },
    resetGroupInfoState: () => groupInfoInitialState,
  },
});

export const { changeGroupName, changeGroupLogo, resetGroupInfoState } = groupInfoSlice.actions;

export default groupInfoSlice;
