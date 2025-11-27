'use client';

import React, { FC, JSX } from 'react';
import ModalWrapper from '@/components/modals/entity/modal-wrapper';
import { useI18n } from '@/hooks/useI18n';
import { getMusicianById } from '@/helpers/getters';
import { ModalParams } from '@/components/modals/entity/type';
import dynamic from 'next/dynamic';
import { useCountRender } from '@/hooks/use-count-render';
import { useAnimatedTabs } from '@/hooks/animated-tabs/use-animated-tabs';
import { GroupMember } from '@/types/old_types';
import { useCloseModal } from '@/components/modals/entity/use-close-modal';

import EditMemberInfo from '@/components/modals/edit-member/tabs/edit-member-info';

const ChoiceMemberInstruments = dynamic(
  () => import('@/components/modals/edit-member/tabs/choice-member-instruments'),
  { ssr: false },
);

const EditMemberModal: FC<ModalParams> = ({ entityId: currentMusicianId }): JSX.Element => {
  useCountRender('EditMemberModal');

  if (!currentMusicianId) {
    throw new Error('currentMusicianId not defined');
  }

  const { t } = useI18n();
  const currentMusician = getMusicianById(currentMusicianId);

  //

  const { setCurrentTabName, animatedTabs } = useAnimatedTabs([
    {
      name: 'edit-member-info',
      component: () => (
        <EditMemberInfo
          currentMusician={currentMusician}
          goToInstrumentsTab={() => setCurrentTabName('choice-member-instruments')}
        />
      ),
    },
    {
      name: 'choice-member-instruments',
      component: () => (
        <ChoiceMemberInstruments
          currentMusicianId={currentMusicianId}
          goBack={() => {
            setCurrentTabName('edit-member-info');
          }}
        />
      ),
    },
  ]);

  return <ModalWrapper title={t('editMember')}>{animatedTabs}</ModalWrapper>;
};

export default EditMemberModal;
