'use client';

import React, { FC, JSX } from 'react';
import { useSelector } from 'react-redux';
import dynamic from 'next/dynamic';
import { ModalNames, ModalParams } from '@/components/modals/entity/type';
import { getCurrentModal } from '@/redux/selectors/dynamic-app-state-selectors';
import EditMonitorModal from '@/components/modals/edit-monitor/edit-monitor-modal';

const EditMemberModal = dynamic(() => import('@/components/modals/edit-member/edit-member-modal'), {
  ssr: false,
});

const EditInstrumentModal = dynamic(
  () => import('@/components/modals/edit-instrument/edit-instrument-modal'),
  {
    ssr: false,
  },
);

const ModalController: FC = (): JSX.Element => {
  const { currentModalName, params } = useSelector(getCurrentModal) ?? {};

  const modalNameComponentMap: Record<ModalNames, (props?: ModalParams) => JSX.Element> = {
    [ModalNames.EditMember]: props => <EditMemberModal {...{ ...props }} />,
    [ModalNames.EditInstrument]: props => <EditInstrumentModal {...{ ...props }} />,
    [ModalNames.EditMonitor]: props => <EditMonitorModal {...{ ...props }} />,
  };

  //

  return currentModalName ? modalNameComponentMap[currentModalName](params) : <></>;
};

export default ModalController;
