import React, { FC, JSX, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { chainTemplates } from '@/data/chain-templates';
import { toggleElementInArray } from '@/helpers/helpers';
import { generateID } from '@/helpers/bd-helpers';
import { addChain } from '@/redux/slices/rider-slice';
import { ListSection } from '@/components/elements/list-section/list-section';
import { TypographyH3 } from '@/components/ui/typography';
import { useI18n } from '@/hooks/use-i18n';
import { DialogFooterActions } from '@/components/modals/entity/dialog-footer-actions';
import { useCloseModal } from '@/components/modals/entity/use-close-modal';

interface CreateNewInstrumentProps {
  goNext: () => void;
}

const CreateNewInstrument: FC<CreateNewInstrumentProps> = ({ goNext }): JSX.Element => {
  const { t } = useI18n();
  const dispatch = useDispatch();
  const { triggerCloseModal } = useCloseModal();

  //

  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);

  //

  const { chainsToDataListAdapter } = adaptersBuilder({});

  const templatesList = chainsToDataListAdapter(chainTemplates);

  //

  const handlerPressItem = (index: number) =>
    setSelectedIndexes(prev => toggleElementInArray(prev, index));

  //

  const createNewChains = () => {
    selectedIndexes.map(index => {
      const id = generateID();

      dispatch(addChain({ ...chainTemplates[index], id }));
    });
  };

  return (
    <div className="grid gap-4">
      <TypographyH3>{t('selectInstruments')}</TypographyH3>

      <ListSection
        data={templatesList}
        handlerPressItem={handlerPressItem}
        selectedIndexes={selectedIndexes}
      />

      <DialogFooterActions
        targetActionLabel={t('common.create')}
        handlerTargetAction={createNewChains}
        goBack={triggerCloseModal}
      />
    </div>
  );
};

export default CreateNewInstrument;
