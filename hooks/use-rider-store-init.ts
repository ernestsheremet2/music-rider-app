import { resetGroupInfoState, setGroupInfoState } from '@/redux/slices/group-info-slice';
import { resetMusiciansState, setMusiciansState } from '@/redux/slices/musicians-slice';
import { resetMonitorsState, setMonitorsState } from '@/redux/slices/monitors-slice';
import { resetRiderState, setRiderState } from '@/redux/slices/rider-slice';
import { useDispatch } from 'react-redux';
import { updateCurrentRiderId } from '@/redux/slices/app-state-slice';
import {StoredRiderData} from "@/redux/store/type";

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

  // TODO: implement clear Rider Data

  return {
    initRider,
  };
};
