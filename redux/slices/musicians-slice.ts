import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { emptyMusician, musiciansInitial } from '@/data/old-structure/musicians-initial';
import { GroupMember, IdType, MemberRole, MonitorLine } from '@/types/old_types';

const musiciansSlice = createSlice({
  name: 'musicians',
  initialState: musiciansInitial,
  reducers: {
    addMusician(state, action: PayloadAction<IdType>) {
      return [...state, { ...emptyMusician, id: action.payload }];
    },
    deleteMusician(state, action: PayloadAction<IdType>) {
      return state.filter(m => m.id !== action.payload);
    },
    changeMemberName(
      state,
      action: PayloadAction<{
        id: IdType;
        newName: string;
      }>,
    ) {
      const { id, newName } = action.payload;

      return state.map(m => (m.id === id ? { ...m, fullName: newName } : m));
    },
    changeMemberPhone(
      state,
      action: PayloadAction<{
        memberId: IdType;
        phone: string;
      }>,
    ) {
      const { memberId, phone } = action.payload;

      return state.map(m => (m.id === memberId ? { ...m, phone } : m));
    },
    changeMemberEmail(
      state,
      action: PayloadAction<{
        memberId: IdType;
        email: string;
      }>,
    ) {
      const { memberId, email } = action.payload;

      return state.map(m => (m.id === memberId ? { ...m, email } : m));
    },
    changeMemberRoles(
      state,
      action: PayloadAction<{
        memberId: IdType;
        roleSlugs: MemberRole[];
      }>,
    ) {
      const { memberId, roleSlugs } = action.payload;

      return state.map(m => (m.id === memberId ? { ...m, roleSlugs } : m));
    },
    setMusiciansState: (state, action: PayloadAction<GroupMember[]>) => {
      return action.payload;
    },
    resetMusiciansState: () => musiciansInitial,
  },
});

export const {
  addMusician,
  deleteMusician,
  changeMemberName,
  changeMemberPhone,
  changeMemberEmail,
  changeMemberRoles,
  setMusiciansState,
  resetMusiciansState,
} = musiciansSlice.actions;

export default musiciansSlice;
