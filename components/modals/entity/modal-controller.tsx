'use client';

import React, { FC, JSX } from 'react';
import { useSelector } from 'react-redux';
import { getOpenedModals } from '@/redux/selectors/appStateSelectors';
import dynamic from 'next/dynamic';
import { ModalNames, ModalParams } from '@/components/modals/entity/type';

const EditMemberModal = dynamic(() => import('@/components/modals/edit-member-modal/edit-member-modal'), {
  ssr: false,
});

const ModalController: FC = (): JSX.Element => {
  const { openedModalName, params } = useSelector(getOpenedModals) ?? {};

  const modalNameComponentMap: Record<ModalNames, (props?: ModalParams) => JSX.Element> = {
    [ModalNames.EditMember]: props => <EditMemberModal {...{ ...props }} />,
    [ModalNames.ChoiceMemberInstrument]: props => <EditMemberModal {...{ ...props }} />,
  };

  return openedModalName ? <>{modalNameComponentMap[openedModalName](params)}</> : <></>;
};

export default ModalController;
