import React, { FC, JSX, useState } from 'react';
import { Sheet } from 'react-modal-sheet';
import { ComponentWithChildren } from '@/types/common-types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { updateModalsSetting } from '@/redux/slices/appStateSlice';
import { useDispatch } from 'react-redux';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  DialogFooterActions,
  ButtonsSaveCancelProps,
} from '@/components/modals/entity/dialog-footer-actions';
import { TypographyLarge, TypographyMuted } from '@/components/ui/typography';

type ModalWrapper = ComponentWithChildren &
  Omit<ButtonsSaveCancelProps, 'closeModal'> & {
    title: string;
    description?: string;
  };

const DesktopDialogWrapper: FC<ModalWrapper> = ({
  children,
  title,
  description,
  ...actionsProps
}): JSX.Element => {
  const dispatch = useDispatch();

  const handlerClose = () => {
    dispatch(updateModalsSetting({ openedModalName: undefined }));
  };

  const handlerOpenChange = (open: boolean) => {
    if (!open) handlerClose();
  };

  return (
    <Dialog defaultOpen onOpenChange={handlerOpenChange}>
      <DialogContent className="sm:max-w-[425px]" showCloseButton={false}>
        {(title || description) && (
          <DialogHeader>
            {title && <DialogTitle>{title}</DialogTitle>}
            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>
        )}
        {children}
        <DialogFooterActions closeModal={handlerClose} {...{ ...actionsProps }} />
      </DialogContent>
    </Dialog>
  );
};

const MobileSheetWrapper: FC<ModalWrapper> = ({
  children,
  title,
  description,
  ...actionsProps
}): JSX.Element => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(true);

  const handlerClose = () => {
    setIsOpen(false);

    setTimeout(() => {
      dispatch(updateModalsSetting({ openedModalName: undefined }));
    }, 201);
  };

  return (
    <Sheet
      isOpen={isOpen}
      onClose={handlerClose}
      snapPoints={[0, 0.5, 1]}
      initialSnap={2}
      // modalEffectRootId={'main-content'}
      // modalEffectThreshold={0}
      avoidKeyboard={true}
    >
      <Sheet.Container>
        <Sheet.Header />
        <Sheet.Content className={'container'}>
          <div className={'flex flex-col gap-4'}>
            {title && <TypographyLarge>{title}</TypographyLarge>}
            {description && <TypographyMuted>{description}</TypographyMuted>}
            {children}
            <DialogFooterActions closeModal={handlerClose} {...{ ...actionsProps }} />
          </div>
        </Sheet.Content>
      </Sheet.Container>
      <Sheet.Backdrop />
    </Sheet>
  );
};

const ModalWrapper: FC<ModalWrapper> = ({ children, ...props }): JSX.Element => {
  const isMobile = useIsMobile();

  return isMobile ? (
    <MobileSheetWrapper {...{ ...props }}>{children}</MobileSheetWrapper>
  ) : (
    <DesktopDialogWrapper {...{ ...props }}>{children}</DesktopDialogWrapper>
  );
};

export default ModalWrapper;
