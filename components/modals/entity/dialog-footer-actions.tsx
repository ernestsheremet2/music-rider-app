import React, { type FC, useState } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { DialogFooter } from '@/components/ui/dialog';
import { DrawerClose } from '@/components/ui/drawer';
import { useDispatch } from 'react-redux';
import { updateModalsSetting } from '@/redux/slices/appStateSlice';
import { Promisable } from 'type-fest';

export type ButtonsSaveCancelProps = {
  targetActionLabel?: string;
  isTargetActionDisabled?: boolean;
  handlerTargetAction?: () => Promisable<void>;
  handlerCancel?: () => void;
  handlerDelete?: () => void;
  goBack: () => void;
};

export const DialogFooterActions: FC<ButtonsSaveCancelProps> = ({
  targetActionLabel,
  isTargetActionDisabled,
  handlerTargetAction,
  handlerCancel,
  handlerDelete,
  goBack,
}) => {
  const { t } = useI18n();

  const [isSaving, setIsSaving] = useState(false);

  const mainLabel = targetActionLabel ?? t('common.save');

  const onPressTargetAction = async () => {
    setIsSaving(true);
    await handlerTargetAction?.();
    goBack?.();
  };

  const onCancel = () => {
    handlerCancel?.();
    console.log('cancel');
    goBack?.();
  };

  const onDelete = () => {
    handlerDelete?.();
    goBack?.();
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
