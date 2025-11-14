import { resetGroupInfoState, setGroupInfoState } from '@/redux/slices/groupInfoSlice';
import { resetMusiciansState, setMusiciansState } from '@/redux/slices/musiciansSlice';
import { resetMonitorsState, setMonitorsState } from '@/redux/slices/monitorsSlice';
import { resetRiderState, setRiderState } from '@/redux/slices/riderSlice';
import { useDispatch } from 'react-redux';
import { StoredRiderData } from '@/feature/storage/const';
import { updateCurrentRiderId } from '@/redux/slices/appStateSlice';

export const useRiderStoreInit = () => {
  const dispatch = useDispatch();

  const initRider = (savedRiderData?: StoredRiderData) => {
    if (savedRiderData?.groupInfo.id) {
      dispatch(updateCurrentRiderId(savedRiderData.groupInfo.id));

      dispatch(setGroupInfoState(savedRiderData.groupInfo));
      dispatch(setMusiciansState(savedRiderData.musicians));
      dispatch(setMonitorsState(savedRiderData.monitors));
      dispatch(setRiderState(savedRiderData.rider));
    } else {
      const id = new Date().toISOString();

      dispatch(updateCurrentRiderId(id));

      dispatch(resetGroupInfoState(id));
      dispatch(resetMusiciansState());
      dispatch(resetMonitorsState());
      dispatch(resetRiderState());
    }
  };

  return {
    initRider,
  };
};
