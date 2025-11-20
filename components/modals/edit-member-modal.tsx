'use client';

import React, { FC, FormEventHandler, JSX } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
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
} from '@/redux/slices/musiciansSlice';
import { MemberRole, Options } from '@/types/old_types';
import { locale } from '@/helpers/locale';
import { ListSection } from '@/components/elements/list-section/list-section';
import { ModalParams } from '@/components/modals/entity/type';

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

  const handlerChangeName = e =>
    dispatch(
      changeMemberName({
        id: currentMusicianId,
        newName: e.nativeEvent.text,
      }),
    );

  const handlerChangePhone = e => {
    dispatch(
      changeMemberPhone({
        memberId: currentMusicianId,
        phone: e.nativeEvent.text,
      }),
    );
  };

  const handlerChangeEmail = e => {
    dispatch(
      changeMemberEmail({
        memberId: currentMusicianId,
        email: e.nativeEvent.text,
      }),
    );
  };

  const handlerChangeRoles: FormEventHandler<HTMLButtonElement> = event => {
    console.log(event);

    // dispatch(
    //   changeMemberRoles({
    //     memberId: currentMusicianId,
    //     roleSlugs: [],
    //   }),
    // );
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
            <div className="grid gap-2">
              <Label htmlFor="fullName">{t('nameNick')}</Label>
              <Input
                id="fullName"
                placeholder={t('nameNick')}
                defaultValue={currentMusician.fullName}
                onChange={handlerChangeName}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="email">{t('email')}</Label>
              <Input
                id="email"
                type="email"
                placeholder={t('email')}
                defaultValue={currentMusician?.email ?? ''}
                onChange={handlerChangeEmail}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="phone">{t('phone')}</Label>
              <Input
                id="phone"
                type="tel"
                placeholder={t('phone')}
                defaultValue={currentMusician?.phone ?? ''}
                onChange={handlerChangePhone}
              />
            </div>

            <div className="grid gap-2">
              <Label>{t('role')}</Label>

              <div className="flex flex-col gap-2">
                {roleOptions.map(({ label, value }) => (
                  <div key={value} className="flex items-center space-x-2">
                    <Checkbox
                      id={`role-${value}`}
                      defaultChecked={currentMusician.roleSlugs?.includes(value)}
                      onChange={handlerChangeRoles}
                    />

                    <Label htmlFor={`role-${value}`} className="text-sm">
                      {label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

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
