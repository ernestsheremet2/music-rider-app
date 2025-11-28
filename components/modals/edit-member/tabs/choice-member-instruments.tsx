import React, { FC, JSX, useEffect, useState } from 'react';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { useGetRiderEnhState } from '@/redux/selectors/rider-selectors';
import { ListSectionItem } from '@/types/old_types';
import { entityRelationsBuilder } from '@/helpers/entity-relations';
import { useMusicianService } from '@/hooks/data-hooks/use-musician-service';
import { toggleElementInArray } from '@/helpers/helpers';
import { ListSection } from '@/components/elements/list-section/list-section';
import { useI18n } from '@/hooks/use-i18n';
import { useCountRender } from '@/hooks/use-count-render';
import { DialogFooterActions } from '@/components/modals/entity/dialog-footer-actions';

interface ChoiceMemberInstrumentsProps {
  currentMusicianId: string;
  goBack: () => void;
}

const ChoiceMemberInstruments: FC<ChoiceMemberInstrumentsProps> = ({
  currentMusicianId,
  goBack,
}): JSX.Element => {
  useCountRender('ChoiceMemberInstruments');
  const { t } = useI18n();

  // const { routeMusicianId } = route.params;

  const riderState = useGetRiderEnhState();
  const { chainsToDataListAdapter } = adaptersBuilder({
    riderState,
    onlyActiveChains: true,
  });
  const instrumentsData: ListSectionItem[] = chainsToDataListAdapter();

  const { getChainsByMusicianId } = entityRelationsBuilder({
    riderState,
    onlyActiveChains: true,
  });

  const { unsetMusicianFromCurrentActiveChains, setMusicianToNewChains } = useMusicianService(
    riderState,
    currentMusicianId,
  );

  const currentChainsIds = getChainsByMusicianId(currentMusicianId).map(i => i.id);

  //

  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);

  //

  const handlerPressItem = (index: number) =>
    setSelectedIndexes(prev => toggleElementInArray(prev, index));

  const handlerSave = () => {
    unsetMusicianFromCurrentActiveChains();

    const newInstrumentIds = selectedIndexes.map(index => instrumentsData[index].id);
    setMusicianToNewChains(newInstrumentIds);
  };

  //

  useEffect(() => {
    const initIndexes = instrumentsData
      .map((instr, index) => currentChainsIds.includes(instr.id) && index)
      .filter(val => typeof val === 'number');

    setSelectedIndexes(initIndexes);
  }, []);

  return (
    <>
      <ListSection
        data={instrumentsData}
        title={t('instruments')}
        handlerPressItem={handlerPressItem}
        selectedIndexes={selectedIndexes}
      />

      <DialogFooterActions
        isTargetActionDisabled={false} // if not changed
        handlerTargetAction={handlerSave}
        goBack={goBack}
      />
    </>
  );
};

export default ChoiceMemberInstruments;
