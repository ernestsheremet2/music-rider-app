import { updateModalsSetting } from '@/redux/slices/dynamic-app-state-slice';
import { useDispatch } from 'react-redux';

export const useCloseModal = () => {
  const dispatch = useDispatch();

  const triggerCloseModal = () => {
    dispatch(updateModalsSetting({ triggerClose: Math.random() }));
  };

  const preventOpenModal = () => {
    dispatch(updateModalsSetting({ currentModalName: undefined, params: undefined }));
  };

  return { triggerCloseModal, preventOpenModal };
};
