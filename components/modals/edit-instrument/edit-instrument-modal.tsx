import React, { FC, JSX, useEffect } from 'react';
import { ModalParams } from '@/components/modals/entity/type';
import ModalWrapper from '@/components/modals/entity/modal-wrapper';
import { useI18n } from '@/hooks/use-i18n';
import { useAnimatedTabs } from '@/hooks/animated-tabs/use-animated-tabs';
import CreateNewInstrument from '@/components/modals/edit-instrument/tabs/create-new-instrument';
import SelectEquipment from '@/components/modals/edit-instrument/tabs/select-equipment';
import SelectMusician from '@/components/modals/edit-instrument/tabs/select-musician';
import EditInstrumentChain from '@/components/modals/edit-instrument/tabs/edit-instrument-chain';
import { TagsKey } from '@/data/old-structure/tags';
import { SlugKey } from '@/data/old-structure/slugs';

export let contextEditInstrumentModalParams = {} as {
  chainId?: string;
  equipmentSlug?: SlugKey;
  equipmentTag?: TagsKey;
  tapIndex?: number;
};

const EditInstrumentModal: FC<ModalParams> = ({ entityId, mode, title }): JSX.Element => {
  const { t } = useI18n();

  contextEditInstrumentModalParams.chainId = entityId;

  //

  const { setCurrentTabName, animatedTabs } = useAnimatedTabs(
    [
      {
        name: 'create-new-instrument',
        component: () => (
          <CreateNewInstrument goNext={() => setCurrentTabName('edit-instrument-chain')} />
        ),
      },
      {
        name: 'edit-instrument-chain',
        component: () => (
          <EditInstrumentChain
            handlerSelectEquipment={() => setCurrentTabName('select-equipment')}
            handlerSelectMusician={() => setCurrentTabName('select-musician')}
          />
        ),
      },
      {
        name: 'select-equipment',
        component: () => (
          <SelectEquipment goBack={() => setCurrentTabName('edit-instrument-chain')} />
        ),
      },
      {
        name: 'select-musician',
        component: () => (
          <SelectMusician goBack={() => setCurrentTabName('edit-instrument-chain')} />
        ),
      },
    ],
    mode === 'create' ? 'create-new-instrument' : 'edit-instrument-chain',
  );

  useEffect(() => {
    return () => {
      contextEditInstrumentModalParams = {};
    };
  }, []);

  return <ModalWrapper title={title || t('createNewInstrument')}>{animatedTabs}</ModalWrapper>;
};

export default EditInstrumentModal;
