'use client';

import React, { FC, JSX } from 'react';
import ModalWrapper from '@/components/modals/entity/modal-wrapper';
import { useI18n } from '@/hooks/use-i18n';
import { ModalParams } from '@/components/modals/entity/type';
import dynamic from 'next/dynamic';
import { useCountRender } from '@/hooks/use-count-render';
import { useAnimatedTabs } from '@/hooks/animated-tabs/use-animated-tabs';

import EditMemberInfo from '@/components/modals/edit-member/tabs/edit-member-info';
import { useGetMusicianById } from '@/redux/selectors/musicians-selectors';
import { GroupMember } from '@/types/old_types';

const ChoiceMemberInstruments = dynamic(
  () => import('@/components/modals/edit-member/tabs/choice-member-instruments'),
  { ssr: false },
);

const EditMemberModal: FC<ModalParams> = ({ entityId: currentMusicianId }): JSX.Element => {
  useCountRender('EditMemberModal');

  if (!currentMusicianId) {
    throw new Error('currentMusicianId not defined');
  }

  const currentMusician = useGetMusicianById(currentMusicianId);

  if (!currentMusician) {
    return <></>;
    // throw new Error(`Musician with id=${currentMusicianId} not found`);
  }

  //

  return <EditMembersModalAnimatedTabs currentMusician={currentMusician} />;
};

//

interface EditMembersModalAnimatedTabs {
  currentMusician: GroupMember;
}

const EditMembersModalAnimatedTabs = ({ currentMusician }: EditMembersModalAnimatedTabs) => {
  const { t } = useI18n();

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
          currentMusicianId={currentMusician.id}
          goBack={() => setCurrentTabName('edit-member-info')}
        />
      ),
    },
  ]);

  return <ModalWrapper title={t('editMember')}>{animatedTabs}</ModalWrapper>;
};

export default EditMemberModal;
