'use client';

import React, { FC, JSX } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import ModalWrapper from '@/components/modals/entity/modal-wrapper';
import { useI18n } from '@/hooks/useI18n';

const EditMemberModal: FC = (): JSX.Element => {
  const { t } = useI18n();

  return (
    <ModalWrapper title={t('editMember')} description={'description'}>
      <form>
        <div className="grid gap-4">
          <div className="grid gap-3">
            <Label htmlFor="name-1">Name</Label>
            <Input id="name-1" name="name" defaultValue="Pedro Duarte" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="username-1">Username</Label>
            <Input id="username-1" name="username" defaultValue="@peduarte" />
          </div>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default EditMemberModal;
