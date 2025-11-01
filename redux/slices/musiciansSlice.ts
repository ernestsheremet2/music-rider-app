import { createSlice } from '@reduxjs/toolkit';
import { emptyMusician, musiciansInitial } from '@/data/old-structure/musiciansInitial';
import { GroupMember, IdType, MemberRole, MonitorLine } from '@/types/old_types';

const musiciansSlice = createSlice({
  name: 'musicians',
  initialState: musiciansInitial,
  reducers: {
    addMusician(state, action: { payload: IdType }) {
      return [...state, { ...emptyMusician, id: action.payload }];
    },
    deleteMusician(state, action: { payload: IdType }) {
      return state.filter(m => m.id !== action.payload);
    },
    changeMemberName(
      state,
      action: {
        payload: {
          id: IdType;
          newName: string;
        };
      },
    ) {
      const { id, newName } = action.payload;

      return state.map(m => (m.id === id ? { ...m, fullName: newName } : m));
    },
    changeMemberPhone(
      state,
      action: {
        payload: {
          memberId: IdType;
          phone: string;
        };
      },
    ) {
      const { memberId, phone } = action.payload;

      return state.map(m => (m.id === memberId ? { ...m, phone } : m));
    },
    changeMemberEmail(
      state,
      action: {
        payload: {
          memberId: IdType;
          email: string;
        };
      },
    ) {
      const { memberId, email } = action.payload;

      return state.map(m => (m.id === memberId ? { ...m, email } : m));
    },
    changeMemberRoles(
      state,
      action: {
        payload: {
          memberId: IdType;
          roleSlugs: MemberRole[];
        };
      },
    ) {
      const { memberId, roleSlugs } = action.payload;

      return state.map(m => (m.id === memberId ? { ...m, roleSlugs } : m));
    },
    setMusiciansState: (state, action: { payload: GroupMember[] }) => {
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
