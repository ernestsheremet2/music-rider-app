import React, { FC, JSX } from 'react';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { useDispatch, useSelector } from 'react-redux';
import { getMusicians } from '@/redux/selectors/musicians-selectors';
import { ListSection } from '@/components/elements/list-section/list-section';
import { generateID } from '@/helpers/bd-helpers';
import { addMusician } from '@/redux/slices/musicians-slice';
import { Card } from '@/components/ui/card';
import { useI18n } from '@/hooks/use-i18n';
import { updateModalsSetting } from '@/redux/slices/dynamic-app-state-slice';
import { ModalNames } from '@/components/modals/entity/type';
import { useCountRender } from '@/hooks/use-count-render';
import { useGetRiderEnhState } from '@/redux/selectors/rider-selectors';

const GroupMembers: FC = (): JSX.Element => {
  useCountRender('GroupMember');

  const { t } = useI18n();
  const dispatch = useDispatch();
  const musiciansState = useSelector(getMusicians);

  const riderState = useGetRiderEnhState();
  const { musiciansToListDataAdapter } = adaptersBuilder({ riderState, onlyActiveChains: true });
  const musiciansListData = musiciansToListDataAdapter(musiciansState);

  const handlerAddMember = () => {
    const id = generateID();
    dispatch(addMusician(id));

    dispatch(
      updateModalsSetting({ currentModalName: ModalNames.EditMember, params: { entityId: id } }),
    );
  };

  const handlerPressItem = (index: number) => {
    const id = musiciansListData.at(index)?.id;

    dispatch(
      updateModalsSetting({ currentModalName: ModalNames.EditMember, params: { entityId: id } }),
    );
  };

  return (
    <Card>
      <ListSection
        title={t('groupParticipants')}
        data={musiciansListData}
        handlerPressAction={handlerAddMember}
        handlerPressItem={handlerPressItem}
      />
    </Card>
  );
};

export default GroupMembers;
