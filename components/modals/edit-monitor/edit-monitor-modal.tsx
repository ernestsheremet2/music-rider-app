import React, { FC, JSX } from 'react';
import { ModalParams } from '@/components/modals/entity/type';
import ModalWrapper from '@/components/modals/entity/modal-wrapper';
import { useI18n } from '@/hooks/use-i18n';
import { useAnimatedTabs } from '@/hooks/animated-tabs/use-animated-tabs';
import { EditMonitor } from '@/components/modals/edit-monitor/tabs/edit-monitor';
import { useGetEnhancedMonitorLine } from '@/redux/selectors/monitors-selectors';
import { entityRelationsBuilder } from '@/helpers/entity-relations';
import { useGetRiderEnhState } from '@/redux/selectors/rider-selectors';
import ChoiceMonitorEquipment from '@/components/modals/edit-monitor/tabs/choice-monitor-equipment';
import ChoiceMonitorInstruments from '@/components/modals/edit-monitor/tabs/choice-monitor-instruments';
import ChoiceMonitorMusician from '@/components/modals/edit-monitor/tabs/choice-monitor-musician';
import { MonitorLine } from '@/types/old_types';

const EditMonitorModal: FC<ModalParams> = ({ entityId: monitorId }): JSX.Element => {
  if (!monitorId) throw new Error('monitorId is not defined');

  const monitorLine = useGetEnhancedMonitorLine(monitorId);
  if (!monitorLine) {
    return <></>;
    // throw new Error('Monitor Line not found');
  }

  return <EditMonitorModalAnimatedTab monitorLine={monitorLine} />;
};

interface EditMonitorModalAnimatedTabProps {
  monitorLine: MonitorLine;
}

const EditMonitorModalAnimatedTab = ({ monitorLine }: EditMonitorModalAnimatedTabProps) => {
  const { t } = useI18n();

  // TODO: refactor with edit-monitor tab
  const riderState = useGetRiderEnhState();

  const { generateMonitorTitle } = entityRelationsBuilder({
    riderState,
    onlyActiveChains: true,
  });

  const title = generateMonitorTitle(monitorLine);

  const { setCurrentTabName, animatedTabs } = useAnimatedTabs([
    {
      name: 'edit-monitor',
      component: () => (
        <EditMonitor
          monitorId={monitorLine.id}
          handlerEditEquipment={() => setCurrentTabName('choice-monitor-equipment')}
          handlerEditMusicians={() => setCurrentTabName('choice-monitor-musician')}
          handlerEditInstruments={() => setCurrentTabName('choice-monitor-instruments')}
        />
      ),
    },
    {
      name: 'choice-monitor-equipment',
      component: () => (
        <ChoiceMonitorEquipment
          monitorLine={monitorLine}
          goBack={() => setCurrentTabName('edit-monitor')}
        />
      ),
    },
    {
      name: 'choice-monitor-instruments',
      component: () => (
        <ChoiceMonitorInstruments
          monitorLine={monitorLine}
          goBack={() => setCurrentTabName('edit-monitor')}
        />
      ),
    },
    {
      name: 'choice-monitor-musician',
      component: () => (
        <ChoiceMonitorMusician
          monitorId={monitorLine.id}
          goBack={() => setCurrentTabName('edit-monitor')}
        />
      ),
    },
  ]);

  return <ModalWrapper title={title}>{animatedTabs}</ModalWrapper>;
};

export default EditMonitorModal;
