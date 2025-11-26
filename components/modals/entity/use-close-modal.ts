import { updateModalsSetting } from '@/redux/slices/appStateSlice';
import { useDispatch } from 'react-redux';

export const useCloseModal = () => {
  const dispatch = useDispatch();

  const closeModal = () => {
    dispatch(updateModalsSetting({ triggerClose: Math.random() }));
  };

  return { closeModal };
};
