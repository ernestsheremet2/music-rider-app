'use client';

import React, { FC, JSX } from 'react';
import { useSelector } from 'react-redux';
import { getCurrentModal } from '@/redux/selectors/appStateSelectors';
import dynamic from 'next/dynamic';
import { ModalNames, ModalParams } from '@/components/modals/entity/type';
import { ModalErrorBoundary } from '@/components/error-boundary';

const EditMemberModal = dynamic(() => import('@/components/modals/edit-member/edit-member-modal'), {
  ssr: false,
});

const EditInstrumentNodal = dynamic(
  () => import('@/components/modals/edit-instrument/edit-instrument-nodal'),
  {
    ssr: false,
  },
);

const ModalController: FC = (): JSX.Element => {
  const { currentModalName, params } = useSelector(getCurrentModal) ?? {};

  const modalNameComponentMap: Record<ModalNames, (props?: ModalParams) => JSX.Element> = {
    [ModalNames.EditMember]: props => <EditMemberModal {...{ ...props }} />,
    [ModalNames.EditInstrument]: props => <EditInstrumentNodal {...{ ...props }} />,
  };

  //

  return currentModalName ? (
    <>
      {/*<ModalErrorBoundary modalTitle={currentModalName}>*/}
      {modalNameComponentMap[currentModalName](params)}
      {/*</ModalErrorBoundary>*/}
    </>
  ) : (
    <></>
  );
};

export default ModalController;
