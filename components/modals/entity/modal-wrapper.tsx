import React, { FC, JSX, useState } from 'react';
import { ComponentWithChildren } from '@/types/common-types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { updateModalsSetting } from '@/redux/slices/dynamic-app-state-slice';
import { useDispatch, useSelector } from 'react-redux';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { cn } from '@/lib/utils';
import { useEffectNotFirstRender } from '@/hooks/use-effect-not-first-render';
import { ModalErrorBoundary } from '@/components/error-boundary';
import { getTriggerCloseModal } from '@/redux/selectors/dynamic-app-state-selectors';

type ModalWrapper = ComponentWithChildren & {
  title: string;
  description?: string;
};

const DesktopDialogWrapper: FC<ModalWrapper> = ({ children, title, description }): JSX.Element => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(true);
  const triggerCloseModal = useSelector(getTriggerCloseModal);

  const handlerClose = () => {
    setIsOpen(false);

    setTimeout(() => {
      dispatch(updateModalsSetting({ currentModalName: undefined, params: undefined }));
    }, 201);
  };

  useEffectNotFirstRender(() => {
    handlerClose();
  }, [triggerCloseModal]);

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
      </DialogContent>
    </Dialog>
  );
};

// const snapPoints = [0.5, 1];

const MobileDrawerWrapper: FC<ModalWrapper> = ({ children, title, description }): JSX.Element => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(true);
  // const [snap, setSnap] = useState<number | string | null>(snapPoints[1]);
  const triggerCloseModal = useSelector(getTriggerCloseModal);

  const handlerClose = () => {
    setIsOpen(false);

    setTimeout(() => {
      dispatch(updateModalsSetting({ currentModalName: undefined, params: undefined }));
    }, 201);
  };

  const handlerOpenChange = (open: boolean) => {
    if (!open) handlerClose();
  };

  useEffectNotFirstRender(() => {
    handlerClose();
  }, [triggerCloseModal]);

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
        </div>
      </DrawerContent>
    </Drawer>
  );
};

const ModalWrapper: FC<ModalWrapper> = ({ children, ...props }): JSX.Element => {
  const isMobile = useIsMobile();

  const innerComponent = (
    <ModalErrorBoundary modalTitle={props.title}>{children}</ModalErrorBoundary>
  );

  return isMobile ? (
    <MobileDrawerWrapper {...{ ...props }}>{innerComponent}</MobileDrawerWrapper>
  ) : (
    <DesktopDialogWrapper {...{ ...props }}>{innerComponent}</DesktopDialogWrapper>
  );
};

export default ModalWrapper;
