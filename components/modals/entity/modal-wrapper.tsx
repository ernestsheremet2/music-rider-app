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
  ButtonsSaveCancelProps,
  DialogFooterActions,
} from '@/components/modals/entity/dialog-footer-actions';
import { TypographyLarge, TypographyMuted } from '@/components/ui/typography';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { cn } from '@/lib/utils';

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

// const snapPoints = [0.5, 1];

const MobileDrawerWrapper: FC<ModalWrapper> = ({
  children,
  title,
  description,
  ...actionsProps
}): JSX.Element => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(true);
  // const [snap, setSnap] = useState<number | string | null>(snapPoints[1]);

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
    <Drawer
      open={isOpen}
      // open={isOpen}
      onOpenChange={handlerOpenChange}
      // snapPoints={snapPoints}
      // activeSnapPoint={snap}
      // setActiveSnapPoint={setSnap}
      // snapToSequentialPoint
      // fadeFromIndex={0}
      // modal={false}
    >
      <DrawerContent>
        {(title || description) && (
          <DrawerHeader className={'container'}>
            {title && <DrawerTitle>{title}</DrawerTitle>}
            {description && <DrawerDescription>{description}</DrawerDescription>}
          </DrawerHeader>
        )}
        <div className={cn('container', true ? 'overflow-y-auto' : 'overflow-hidden')}>
          {children}
          <DialogFooterActions closeModal={handlerClose} {...{ ...actionsProps }} />
        </div>
        {/*<DrawerFooter className="pt-2">*/}
        {/*  <DrawerClose asChild>*/}
        {/*    <Button variant="outline">Cancel</Button>*/}
        {/*  </DrawerClose>*/}
        {/*</DrawerFooter>*/}
      </DrawerContent>
    </Drawer>
  );
};

// TODO delete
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
      snapPoints={[0, 1]}
      initialSnap={1}
      // modalEffectRootId={'main-content'}
      // modalEffectThreshold={0}
      avoidKeyboard={true}
    >
      <Sheet.Container>
        <Sheet.Header />
        <Sheet.Content>
          <div className={'container flex flex-col gap-4'}>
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
