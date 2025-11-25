'use client';

import React, { FC, JSX } from 'react';
import ModalWrapper from '@/components/modals/entity/modal-wrapper';
import { useI18n } from '@/hooks/useI18n';
import { getMusicianById } from '@/helpers/getters';
import { useGetRiderEnhState } from '@/redux/selectors/riderSelectors';
import { useMusicianService } from '@/hooks/data-hooks/use-musician-service';
import { ModalParams } from '@/components/modals/entity/type';
import EditMemberInfo from '@/components/modals/edit-member-modal/tabs/edit-member-info';
import dynamic from 'next/dynamic';
import { useCountRender } from '@/hooks/useCountRender';
import { useAnimatedTabs } from '@/hooks/animated-tabs/use-animated-tabs';

const ChoiceMemberInstruments = dynamic(
  () => import('@/components/modals/edit-member-modal/tabs/choice-member-instruments'),
  { ssr: false },
);

const EditMemberModal: FC<ModalParams> = ({ entityId: currentMusicianId }): JSX.Element => {
  useCountRender('EditMemberModal');

  if (!currentMusicianId) {
    throw new Error('currentMusicianId not defined');
  }

  const { t } = useI18n();
  const currentMusician = getMusicianById(currentMusicianId);
  const riderState = useGetRiderEnhState();

  const { handlerDeleteMusician } = useMusicianService(riderState, currentMusicianId);

  //

  const { setCurrentTabName, AnimatedTabsWrapper } = useAnimatedTabs([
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
      // component: () => (
      //   <EditMemberInfo
      //     currentMusician={currentMusician}
      //     goToInstrumentsTab={() => setCurrentTabName('edit-member-info')}
      //   />
      // ),
      component: () => <ChoiceMemberInstruments currentMusicianId={currentMusicianId} />,
    },
  ]);

  return (
    <ModalWrapper title={t('editMember')} handlerDelete={handlerDeleteMusician}>
      {AnimatedTabsWrapper}
    </ModalWrapper>
  );
};

export default EditMemberModal;
