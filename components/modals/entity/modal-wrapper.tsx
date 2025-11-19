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
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';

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
  const [isOpen, setIsOpen] = useState(true);

  const handlerClose = () => {
    setIsOpen(false);

    setTimeout(() => {
      dispatch(updateModalsSetting({ openedModalName: undefined }));
    }, 201);
  };

  const handlerOpenChange = (open: boolean) => {
    if (!open) handlerClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handlerOpenChange}>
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

const MobileDrawerWrapper: FC<ModalWrapper> = ({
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

  const handlerOpenChange = (open: boolean) => {
    if (!open) handlerClose();
  };

  return (
    <Drawer open={isOpen} onOpenChange={handlerOpenChange}>
      <DrawerContent className={'container'}>
        {(title || description) && (
          <DrawerHeader>
            {title && <DrawerTitle>{title}</DrawerTitle>}
            {description && <DrawerDescription>{description}</DrawerDescription>}
          </DrawerHeader>
        )}
        {children}
        <DialogFooterActions closeModal={handlerClose} {...{ ...actionsProps }} />
        {/*<DrawerFooter className="pt-2">*/}
        {/*  <DrawerClose asChild>*/}
        {/*    <Button variant="outline">Cancel</Button>*/}
        {/*  </DrawerClose>*/}
        {/*</DrawerFooter>*/}
      </DrawerContent>
    </Drawer>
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
    // <MobileSheetWrapper {...{ ...props }}>{children}</MobileSheetWrapper>
    <MobileDrawerWrapper {...{ ...props }}>{children}</MobileDrawerWrapper>
  ) : (
    <DesktopDialogWrapper {...{ ...props }}>{children}</DesktopDialogWrapper>
  );
};

export default ModalWrapper;
