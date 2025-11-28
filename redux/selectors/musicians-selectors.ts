import { useSelector } from 'react-redux';
import { IdType } from '@/types/old_types';
import {RootState} from "@/redux/store/type";

export const getMusicians = (state: RootState) => state.musicians;
export const useGetMusicianById = (id: IdType) => useSelector(getMusicians).find(m => m.id === id);
