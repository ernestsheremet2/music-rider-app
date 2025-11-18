'use client';

import React, { FC, JSX } from 'react';
import { ModalNames } from '@/data/modal-names';
import { useSelector } from 'react-redux';
import { getOpenedModalName } from '@/redux/selectors/appStateSelectors';
import EditMemberModal from '@/components/modals/edit-member-modal';

// TODO: import dynamic
// const EditMemberModal = dynamic(() => import('@/components/modals/edit-member-modal'), { ssr: false });

const ModalController: FC = (): JSX.Element => {
  const openedModalName = useSelector(getOpenedModalName);

  const modalNameComponentMap: Record<ModalNames, FC> = {
    [ModalNames.EditMember]: EditMemberModal,
    [ModalNames.ChoiceMemberInstrument]: EditMemberModal,
  };

  return openedModalName ? <>{modalNameComponentMap[openedModalName]({})}</> : <></>;
};

export default ModalController;
