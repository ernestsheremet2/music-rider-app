import React, { FC, JSX } from 'react';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { useDispatch, useSelector } from 'react-redux';
import { getMusicians } from '@/redux/selectors/musiciansSelectors';
import { ListSection } from '@/components/elements/list-section/list-section';
import { generateID } from '@/helpers/BD_helpers';
import { addMusician } from '@/redux/slices/musiciansSlice';
import { Card } from '@/components/ui/card';
import { useI18n } from '@/hooks/useI18n';
import { updateModalsSetting } from '@/redux/slices/dynamic-app-state-slice';
import { ModalNames } from '@/components/modals/entity/type';
import { useCountRender } from '@/hooks/use-count-render';

const GroupMember: FC = (): JSX.Element => {
  useCountRender('GroupMember');

  const { t } = useI18n();
  const dispatch = useDispatch();
  const musiciansState = useSelector(getMusicians);

  const { musiciansToListDataAdapter } = adaptersBuilder({ onlyActiveChains: true });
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

export default GroupMember;
