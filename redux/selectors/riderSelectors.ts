import { enhanceRiderChain, enhanceRiderState } from '@/helpers/enhancers';
import { RootState } from '@/redux/store/store';
import { type EnhancedRiderChain, IdType, type RiderChain } from '@/types/old_types';
import { useSelector } from 'react-redux';

export const getRiderState = (state: RootState) => state.rider;

export const useGetRiderEnhState = (): EnhancedRiderChain[] => {
  const rider = useSelector(getRiderState);
  return enhanceRiderState(rider);
};

export const useGetRiderEnhChain = (id: IdType): EnhancedRiderChain | undefined => {
  const chain: RiderChain | undefined = useSelector((state: RootState) =>
    state.rider.find(ch => ch.id === id),
  );

  return !!chain ? enhanceRiderChain(chain) : undefined;
};

// export const getInstrumentsList = (): EquipmentItemInFinalList[] => {
//   const stateBS = useSelector(getStateBS);
//   const mappedData = new Map<string, EquipmentItemInFinalList>();
//
//   stateBS.map(line => {
//     if( line.instrument.tags.includes(tags.mixer)) return;
//     mappedData.set(line.instrument.name[0], line.instrument)
//   });
//
//   return Array.from(mappedData, ([_, value]) => ({...value}));
// };
