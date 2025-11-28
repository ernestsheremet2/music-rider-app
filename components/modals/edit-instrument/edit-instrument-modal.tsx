import React, { FC, JSX } from 'react';
import { ModalParams } from '@/components/modals/entity/type';
import ModalWrapper from '@/components/modals/entity/modal-wrapper';
import { useI18n } from '@/hooks/use-i18n';
import { useAnimatedTabs } from '@/hooks/animated-tabs/use-animated-tabs';

const EditInstrumentModal: FC<ModalParams> = ({
  entityId: currentInstrumentId,
  title,
}): JSX.Element => {
  const { t } = useI18n();

  if (!currentInstrumentId) {
    throw new Error('currentInstrumentId not defined');
  }

  //

  const { setCurrentTabName, animatedTabs } = useAnimatedTabs([
    {
      name: 'create-new-instrument',
      component: () => <></>,
    },
    {
      name: 'edit-instrument-chain',
      component: () => <></>,
    },
    {
      name: 'select-equipment',
      component: () => <></>,
    },
    {
      name: 'select-musician',
      component: () => <></>,
    },
  ]);

  return <ModalWrapper title={title || t('createNewInstrument')}>{animatedTabs}</ModalWrapper>;
};

export default EditInstrumentModal;
