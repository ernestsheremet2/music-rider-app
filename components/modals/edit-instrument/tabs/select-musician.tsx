import React, { FC, JSX, useEffect, useState } from 'react';
import { contextEditInstrumentModalParams } from '@/components/modals/edit-instrument/edit-instrument-modal';
import { useDispatch, useSelector } from 'react-redux';
import { getMusicians } from '@/redux/selectors/musicians-selectors';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { useGetRiderEnhChain } from '@/redux/selectors/rider-selectors';
import { toggleElementInArray } from '@/helpers/helpers';
import { changeMusician } from '@/redux/slices/rider-slice';
import { ListSection } from '@/components/elements/list-section/list-section';
import { useI18n } from '@/hooks/use-i18n';
import { DialogFooterActions } from '@/components/modals/entity/dialog-footer-actions';

interface SelectMusicianProps {
  goBack: () => void;
}

const SelectMusician: FC<SelectMusicianProps> = ({ goBack }): JSX.Element => {
  const { chainId } = contextEditInstrumentModalParams;
  if (!chainId) throw new Error('currentInstrumentId in not defined');

  const { t } = useI18n();
  const dispatch = useDispatch();
  const musiciansState = useSelector(getMusicians);

  const { musiciansToListDataAdapter } = adaptersBuilder({});
  const musiciansListData = musiciansToListDataAdapter(musiciansState);

  const currentChain = useGetRiderEnhChain(chainId);
  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);

  const handlerPress = (index: number) => {
    setSelectedIndexes(prev => toggleElementInArray(prev, index));
  };

  const handlerSave = () => {
    const newMusicianIds = musiciansListData
      .filter((_, i) => selectedIndexes.includes(i))
      .map(m => m.id);

    dispatch(changeMusician({ chainId, newMusicianIds }));
  };

  useEffect(() => {
    const initIndexes = musiciansListData.flatMap((m, i) =>
      currentChain?.musicianIds?.includes(m.id) ? i : [],
    );
    setSelectedIndexes(initIndexes);
  }, [chainId]);

  return (
    <div className="grid gap-4">
      <ListSection
        data={musiciansListData}
        title={t('musicians')}
        handlerPressItem={handlerPress}
        selectedIndexes={selectedIndexes}
      />

      {/*<Spacer size={50} />*/}

      <DialogFooterActions handlerTargetAction={handlerSave} goBack={goBack} />
    </div>
  );
};

export default SelectMusician;
