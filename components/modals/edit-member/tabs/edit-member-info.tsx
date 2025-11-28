import React, { ChangeEvent, FC, JSX } from 'react';
import { useI18n } from '@/hooks/use-i18n';
import { useDispatch } from 'react-redux';
import { GroupMember, MemberRole, Options } from '@/types/old_types';
import { rolesData } from '@/data/roles';
import { locale } from '@/helpers/locale';
import { useGetRiderEnhState } from '@/redux/selectors/rider-selectors';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { entityRelationsBuilder } from '@/helpers/entity-relations';
import {
  changeMemberEmail,
  changeMemberName,
  changeMemberPhone,
  changeMemberRoles,
} from '@/redux/slices/musicians-slice';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { PencilIcon } from 'lucide-react';
import { ListSection } from '@/components/elements/list-section/list-section';
import InputField from '@/components/elements/form/input-field';
import CheckboxGroup from '@/components/elements/form/checkbox-group';
import { DialogFooterActions } from '@/components/modals/entity/dialog-footer-actions';
import { useMusicianService } from '@/hooks/data-hooks/use-musician-service';
import { useCloseModal } from '@/components/modals/entity/use-close-modal';

interface EditMemberInfo {
  currentMusician: GroupMember;
  goToInstrumentsTab: () => void;
}

const roleOptions: Options<MemberRole> = rolesData.map(r => ({
  label: locale(r.label) || r.slug,
  value: r.slug,
}));

const EditMemberInfo: FC<EditMemberInfo> = ({
  currentMusician,
  goToInstrumentsTab,
}): JSX.Element => {
  const { t } = useI18n();
  const dispatch = useDispatch();

  const riderState = useGetRiderEnhState();
  const { chainsToDataListAdapter } = adaptersBuilder({ riderState, onlyActiveChains: true });
  const { getChainsByMusicianId } = entityRelationsBuilder({
    riderState,
    onlyActiveChains: true,
  });

  const currentChains = getChainsByMusicianId(currentMusician.id);
  const currentChainsData = chainsToDataListAdapter(currentChains);

  const { handlerDeleteMusician } = useMusicianService(riderState, currentMusician.id);
  const { triggerCloseModal } = useCloseModal();

  //

  const handlerChangeName = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(
      changeMemberName({
        id: currentMusician.id,
        newName: e.target.value,
      }),
    );
  };

  const handlerChangePhone = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(
      changeMemberPhone({
        memberId: currentMusician.id,
        phone: e.target.value,
      }),
    );
  };

  const handlerChangeEmail = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(
      changeMemberEmail({
        memberId: currentMusician.id,
        email: e.target.value,
      }),
    );
  };

  const handlerChangeRoles = (roles: MemberRole[]) => {
    dispatch(
      changeMemberRoles({
        memberId: currentMusician.id,
        roleSlugs: roles,
      }),
    );
  };

  return (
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
          handlerPressAction={goToInstrumentsTab}
        />
      </div>

      <DialogFooterActions handlerDelete={handlerDeleteMusician} goBack={triggerCloseModal} />
    </div>
  );
};

export default EditMemberInfo;
