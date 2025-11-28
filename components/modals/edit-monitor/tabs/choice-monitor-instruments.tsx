import React, { FC, useEffect, useState } from 'react';
import { ListSectionItem, MonitorLine } from '@/types/old_types';
import { useGetRiderEnhState } from '@/redux/selectors/rider-selectors';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { entityRelationsBuilder } from '@/helpers/entity-relations';
import { useMonitorService } from '@/hooks/data-hooks/use-monitor-service';
import { toggleElementInArray } from '@/helpers/helpers';
import { ListSection } from '@/components/elements/list-section/list-section';
import { useI18n } from '@/hooks/use-i18n';
import { DialogFooterActions } from '@/components/modals/entity/dialog-footer-actions';

interface ChoiceMonitorInstrumentsProps {
  monitorLine: MonitorLine;
  goBack: () => void;
}

const ChoiceMonitorInstruments: FC<ChoiceMonitorInstrumentsProps> = ({ monitorLine, goBack }) => {
  const { t } = useI18n();

  const riderState = useGetRiderEnhState();
  const { chainsToDataListAdapter } = adaptersBuilder({
    riderState,
    onlyActiveChains: true,
  });
  const chainsData: ListSectionItem[] = chainsToDataListAdapter();

  const { getChainsByMonitorId } = entityRelationsBuilder({
    riderState,
    onlyActiveChains: true,
  });

  const { unsetMonitorsFromCurrentActiveChains, setMonitorsToNewChains } = useMonitorService(
    riderState,
    monitorLine.id,
  );

  const currentChainsIds = getChainsByMonitorId(monitorLine.id).map(i => i.id);

  //

  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);

  //

  const handlerPressItem = (index: number) =>
    setSelectedIndexes(prev => toggleElementInArray(prev, index));

  const handlerSave = () => {
    unsetMonitorsFromCurrentActiveChains();

    const newChainIds = selectedIndexes.map(index => chainsData[index].id);
    setMonitorsToNewChains(newChainIds);
  };

  //

  useEffect(() => {
    const initIndexes = chainsData
      .map((instr, index) => currentChainsIds.includes(instr.id) && index)
      .filter(val => typeof val === 'number');

    setSelectedIndexes(initIndexes);
  }, []);

  return (
    <div className="grid gap-4">
      <ListSection
        data={chainsData}
        title={t('instruments')}
        handlerPressItem={handlerPressItem}
        selectedIndexes={selectedIndexes}
      />

      <DialogFooterActions
        isTargetActionDisabled={false} // if not changed
        handlerTargetAction={handlerSave}
        goBack={goBack}
      />
    </div>
  );
};

export default ChoiceMonitorInstruments;
