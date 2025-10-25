import { useSelector } from 'react-redux';
import type { IdType, MonitorLine } from '@/types/old_types';
import { enhanceMonitorLine, enhanceMonitors } from '@/helpers/enhancers';
import { RootState } from '@/redux/store/store';

export const getMonitorState = (state: RootState) => state.monitors;

export const useGetEnhancedMonitorsState = (): MonitorLine[] => {
  const monitors = useSelector(getMonitorState);

  return enhanceMonitors(monitors);
};

export const useGetEnhancedMonitorLine = (id: IdType): MonitorLine | undefined => {
  const monitor = useSelector((state: RootState) => state.monitors.find(m => m.id === id));

  return !!monitor ? enhanceMonitorLine(monitor) : undefined;
};
