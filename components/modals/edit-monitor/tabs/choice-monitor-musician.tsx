import React, { FC, useEffect, useState } from 'react';
import { useI18n } from '@/hooks/use-i18n';
import { useGetRiderEnhState } from '@/redux/selectors/rider-selectors';
import { useSelector } from 'react-redux';
import { getMusicians } from '@/redux/selectors/musicians-selectors';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { entityRelationsBuilder } from '@/helpers/entity-relations';
import { useMonitorService } from '@/hooks/data-hooks/use-monitor-service';
import { toggleElementInArray } from '@/helpers/helpers';
import { ListSection } from '@/components/elements/list-section/list-section';
import { DialogFooterActions } from '@/components/modals/entity/dialog-footer-actions';

interface ChoiceMonitorMusicianProps {
  monitorId: string;
  goBack: () => void;
}

// TODO: refactore with ChoiceMonitorInstrument
const ChoiceMonitorMusician: FC<ChoiceMonitorMusicianProps> = ({ monitorId, goBack }) => {
  const { t } = useI18n();

  const riderState = useGetRiderEnhState();
  const musiciansState = useSelector(getMusicians);

  //

  const { musiciansToListDataAdapter } = adaptersBuilder({
    riderState,
    onlyActiveChains: true,
  });

  const { getChainsByMusicianId, getMusiciansByMonitorId, haveMusicianInstrument } =
    entityRelationsBuilder({
      riderState,
      onlyActiveChains: true,
    });

  const { unsetMonitorsFromCurrentActiveChains, setMonitorsToNewChains } = useMonitorService(
    riderState,
    monitorId,
  );

  //

  const musiciansListData = musiciansToListDataAdapter(
    musiciansState.filter(m => haveMusicianInstrument(m.id)),
  );
  const currentMusiciansIds = getMusiciansByMonitorId(monitorId)?.map(m => m.id);

  //

  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);

  //

  const handlerPressItem = (index: number) =>
    setSelectedIndexes(prev => toggleElementInArray(prev, index));

  const handlerSave = () => {
    unsetMonitorsFromCurrentActiveChains();

    const newChainsIds = selectedIndexes
      .map(index => getChainsByMusicianId(musiciansListData[index].id).map(ch => ch.id))
      .flat();

    setMonitorsToNewChains(newChainsIds);
  };

  //
  useEffect(() => {
    const initIndexes = musiciansListData
      .map((item, index) => currentMusiciansIds.includes(item.id) && index)
      .filter(val => typeof val === 'number');

    setSelectedIndexes(initIndexes);
  }, []);

  return (
    <div className="grid gap-4">
      <ListSection
        title={t('musicians')}
        data={musiciansListData}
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

export default ChoiceMonitorMusician;
