import React, { FC, JSX } from 'react';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { useDispatch, useSelector } from 'react-redux';
import { getMusicians } from '@/redux/selectors/musiciansSelectors';
import { ListSection } from '@/components/elements/list-section/list-section';
import { generateID } from '@/helpers/BD_helpers';
import { addMusician } from '@/redux/slices/musiciansSlice';
import { Card } from '@/components/ui/card';
import { useI18n } from '@/hooks/useI18n';
import { updateModalsSetting } from '@/redux/slices/appStateSlice';
import { ModalNames } from '@/data/modal-names';

const GroupMember: FC = (): JSX.Element => {
  const { t } = useI18n();
  const dispatch = useDispatch();
  const musiciansState = useSelector(getMusicians);

  const { musiciansToListDataAdapter } = adaptersBuilder({ onlyActiveChains: true });
  const musiciansListData = musiciansToListDataAdapter(musiciansState);

  const handlerAddMember = () => {
    const id = generateID();
    dispatch(addMusician(id));

    // // @ts-ignore
    // navigation.navigate(ModalRoutes.EDIT_PARTICIPANT, {
    //   id,
    // });
  };

  const handlerPressItem = (index?: number) => {
    const id = index && musiciansListData.at(index)?.id;

    dispatch(updateModalsSetting({ openedModalName: ModalNames.EditMember }));

    // // @ts-ignore
    // navigation.navigate(ModalRoutes.EDIT_PARTICIPANT, {
    //   id,
    // });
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
