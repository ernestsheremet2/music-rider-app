import React, { type FC, useState } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { DialogFooter } from '@/components/ui/dialog';

export type ButtonsSaveCancelProps = {
  targetActionLabel?: string;
  isTargetActionDisabled?: boolean;
  handlerTargetAction?: () => void;
  handlerCancel?: () => void;
  handlerDelete?: () => void;
  closeModal: () => void;
};

export const BottomActionButtons: FC<ButtonsSaveCancelProps> = ({
  targetActionLabel,
  isTargetActionDisabled,
  handlerTargetAction,
  handlerCancel,
  handlerDelete,
  closeModal,
}) => {
  const { t } = useI18n();
  const [isSaving, setIsSaving] = useState(false);

  const mainLabel = targetActionLabel ?? t('common.save');

  const onPressTargetAction = async () => {
    setIsSaving(true);
    handlerTargetAction && handlerTargetAction();
    closeModal();
  };

  const onCancel = () => {
    handlerCancel && handlerCancel();
    closeModal();
  };

  const onDelete = () => {
    handlerDelete && handlerDelete();
    closeModal();
  };

  return (
    <DialogFooter>
      {!handlerDelete ? (
        <></>
      ) : (
        <Button variant={'destructive'} onClick={onDelete}>
          {t('common.delete')}
        </Button>
      )}

      <div className={'flex-grow hidden sm:flex'} />

      <Button variant="secondary" onClick={onCancel}>
        {t('common.cancel')}
      </Button>

      <Button
        type="submit"
        onClick={onPressTargetAction}
        disabled={isTargetActionDisabled || isSaving}
      >
        {isSaving && <Spinner />}
        {mainLabel}
      </Button>
    </DialogFooter>
  );
};
