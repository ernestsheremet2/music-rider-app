import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const groupInfoInitialState = {
  id: undefined as string | undefined, // as rider_id
  created_at: null as string | null,
  updated_at: null as string | null,
  name: undefined as string | undefined,
  logoUrl: undefined as string | undefined,
} as const;

// export type GroupInfo = ConstObjectToType<typeof groupInfoInitialState>;
export type GroupInfo = typeof groupInfoInitialState;

// TODO: group info or rider info???
const groupInfoSlice = createSlice({
  name: 'group_info',
  initialState: groupInfoInitialState as GroupInfo,
  reducers: {
    changeGroupName(state, action: PayloadAction<string>) {
      return { ...state, name: action.payload };
    },
    changeGroupLogo(state, action: PayloadAction<string>) {
      return { ...state, logoUrl: action.payload };
    },
    setGroupInfoState: (state, action: PayloadAction<GroupInfo>) => {
      return action.payload;
    },
    resetGroupInfoState: (state, action: PayloadAction<string>) => ({
      ...groupInfoInitialState,
      id: action.payload,
      created_at: new Date().toISOString(),
      name: 'New Rider',
    }),
  },
});

export const { changeGroupName, changeGroupLogo, setGroupInfoState, resetGroupInfoState } =
  groupInfoSlice.actions;

export default groupInfoSlice;
