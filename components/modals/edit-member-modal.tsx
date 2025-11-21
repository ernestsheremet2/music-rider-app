'use client';

import React, { ChangeEvent, FC, JSX } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { PencilIcon } from 'lucide-react';
import ModalWrapper from '@/components/modals/entity/modal-wrapper';
import { useI18n } from '@/hooks/useI18n';
import { useDispatch } from 'react-redux';
import { getMusicianById } from '@/helpers/getters';
import { rolesData } from '@/data/roles';
import { useGetRiderEnhState } from '@/redux/selectors/riderSelectors';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { entityRelationsBuilder } from '@/helpers/entity_relations';
import { useMusicianService } from '@/hooks/data-hooks/use-musician-service';
import {
  changeMemberEmail,
  changeMemberName,
  changeMemberPhone,
  changeMemberRoles,
} from '@/redux/slices/musiciansSlice';
import { MemberRole, Options } from '@/types/old_types';
import { locale } from '@/helpers/locale';
import { ListSection } from '@/components/elements/list-section/list-section';
import { ModalParams } from '@/components/modals/entity/type';
import InputField from '@/components/elements/form/Input-field';
import CheckboxGroup from '@/components/elements/form/checkbox-group';

const EditMemberModal: FC<ModalParams> = ({ entityId: currentMusicianId = '1' }): JSX.Element => {
  if (!currentMusicianId) {
    throw new Error('currentMusicianId not defined');
  }

  const { t } = useI18n();

  const dispatch = useDispatch();
  const currentMusician = getMusicianById(currentMusicianId);

  const roleOptions: Options<MemberRole> = rolesData.map(r => ({
    label: locale(r.label) || r.slug,
    value: r.slug,
  }));

  const riderState = useGetRiderEnhState();
  const { chainsToDataListAdapter } = adaptersBuilder({ riderState, onlyActiveChains: true });
  const { getChainsByMusicianId } = entityRelationsBuilder({
    riderState,
    onlyActiveChains: true,
  });

  const { handlerDeleteMusician } = useMusicianService(riderState, currentMusicianId);

  const currentChains = getChainsByMusicianId(currentMusicianId);
  const currentChainsData = chainsToDataListAdapter(currentChains);

  //

  const handlerChangeName = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(
      changeMemberName({
        id: currentMusicianId,
        newName: e.target.value,
      }),
    );
  };

  const handlerChangePhone = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(
      changeMemberPhone({
        memberId: currentMusicianId,
        phone: e.target.value,
      }),
    );
  };

  const handlerChangeEmail = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(
      changeMemberEmail({
        memberId: currentMusicianId,
        email: e.target.value,
      }),
    );
  };

  const handlerChangeRoles = (roles: MemberRole[]) => {
    dispatch(
      changeMemberRoles({
        memberId: currentMusicianId,
        roleSlugs: roles,
      }),
    );
  };

  const handlerEditInstrument = () => {
    // @ts-ignore
    navigation.navigate(EditMemberTabRoutes.CHOICE_MEMBER_INSTRUMENT);
  };

  if (!currentMusician) {
    return <></>;
  }

  return (
    <ModalWrapper title={t('editMember')} handlerDelete={handlerDeleteMusician}>
      <form>
        <div className="grid gap-4">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <Avatar className="w-48 h-48">
                <AvatarImage src={currentMusician.avatarUrl} alt="Member avatar" />
                <AvatarFallback>{currentMusician.fullName?.charAt(0) || 'M'}</AvatarFallback>
              </Avatar>
              <Button
                size="icon"
                className="absolute bottom-2 right-2 rounded-full bg-blue-500 hover:bg-blue-600"
                onClick={() => {}}
              >
                <PencilIcon className="w-5 h-5 text-white" />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <InputField
              label={t('nameNick')}
              placeholder={t('nameNick')}
              defaultValue={currentMusician.fullName}
              onChange={handlerChangeName}
            />

            <InputField
              label={t('email')}
              placeholder={t('email')}
              defaultValue={currentMusician?.email ?? ''}
              onChange={handlerChangeEmail}
            />

            <InputField
              label={t('phone')}
              placeholder={t('phone')}
              defaultValue={currentMusician?.phone ?? ''}
              onChange={handlerChangePhone}
            />

            <CheckboxGroup
              label={t('role')}
              name={'role'}
              initialChecked={currentMusician.roleSlugs}
              options={roleOptions}
              onChange={handlerChangeRoles}
            />

            <ListSection
              title={t('instruments')}
              data={currentChainsData}
              actionType={'edit'}
              handlerPressAction={handlerEditInstrument}
            />
          </div>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default EditMemberModal;
