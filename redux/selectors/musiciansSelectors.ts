import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store/store';
import { IdType } from '@/types/old_types';

export const getMusicians = (state: RootState) => state.musicians;
export const useGetMusicianById = (id: IdType) => useSelector(getMusicians).find(m => m.id === id);
