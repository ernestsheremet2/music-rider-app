import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { getCurrentRiderId } from '@/redux/selectors/app-state-selectors';
import { getGroupInfoState } from '@/redux/selectors/group-info-selectors';
import { useRiderStoreInit } from '@/hooks/use-rider-store-init';
import { StoredRiderData } from '@/redux/store/type';
import { getLocalStorageItem } from '@/redux/helpers/storage-helpers';
import { getRiderStorageKey } from '@/feature/storage/const';

export const useGetRiderLoaded = () => {
  const [isRiderLoaded, setIsRiderLoaded] = useState(false);

  const currentRiderId = useSelector(getCurrentRiderId);
  const { id: storeRiderId } = useSelector(getGroupInfoState);
  const { initRider } = useRiderStoreInit();

  useEffect(() => {
    if (!currentRiderId) {
      throw new Error('Rider not defined');
    }

    if (currentRiderId === storeRiderId) {
      setIsRiderLoaded(true);
      return;
    }

    const savedRiderData: StoredRiderData = getLocalStorageItem(getRiderStorageKey(currentRiderId));

    if (!savedRiderData) {
      throw new Error('Saved rider data not found');
    }

    initRider(savedRiderData);
    setIsRiderLoaded(true);

    // TODO: implement clear Rider Data
  }, []);

  return {
    isRiderLoaded,
  };
};
