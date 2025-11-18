'use client';

import React, { FC, JSX, useCallback, useEffect, useState } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { toast } from 'sonner';

interface PWAUpdateState {
  isOnline: boolean;
  lastUpdateCheck: Date | null;
}

const NewAppVersionListener: FC = (): JSX.Element => {
  const { t } = useI18n();

  const [state, setState] = useState<PWAUpdateState>({
    isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
    lastUpdateCheck: null,
  });

  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);

  // Check for updates manually
  const checkForUpdate = useCallback(async (): Promise<void> => {
    if (!registration || !state.isOnline) return;
    console.log('Client: check for update');

    try {
      await registration.update();

      setState(prev => ({ ...prev, lastUpdateCheck: new Date() }));
    } catch (error) {
      console.error('Update check failed:', error);
    }
  }, [registration, state.isOnline]);

  const showUpdateNotification = useCallback(() => {
    toast.info(t('update.newVersionAvailable'), {
      duration: 60 * 1000,
      action: {
        label: t('common.update'),
        onClick: () => window.location.reload(),
      },
    });
  }, [t]);

  //

  // Cleanup controller change listener on unmount
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;

    navigator.serviceWorker.ready.then(reg => {
      setRegistration(reg);
    });

    //

    if (navigator.serviceWorker.controller) {
      console.log('Adding controllerchange listener...');
      navigator.serviceWorker.addEventListener('controllerchange', showUpdateNotification);
    }

    return () => {
      console.log('Remove controllerchange listener...');
      navigator.serviceWorker.removeEventListener('controllerchange', showUpdateNotification);
    };
  }, [showUpdateNotification]);

  // useEffect(() => {
  //   if (!state.isOnline) return;
  //
  //   const interval = setInterval(() => checkForUpdate, 60 * 1000); // Check every 1 minute
  //
  //   return () => clearInterval(interval);
  // }, [checkForUpdate, state.isOnline]);

  // useEffect(() => {
  //   if (typeof window !== 'undefined') {
  //     window.addEventListener('online', checkForUpdate);
  //
  //     return () => {
  //       window.removeEventListener('online', checkForUpdate);
  //     };
  //   }
  // }, [checkForUpdate]);

  // useEffect(() => {
  //   const handleFocus = () => {
  //     if (!document.hidden && state.isOnline) {
  //       void checkForUpdate();
  //     }
  //   };
  //
  //   if (typeof window !== 'undefined') {
  //     window.addEventListener('focus', handleFocus);
  //     document.addEventListener('visibilitychange', handleFocus);
  //     return () => {
  //       window.removeEventListener('focus', handleFocus);
  //       document.removeEventListener('visibilitychange', handleFocus);
  //     };
  //   }
  // }, [checkForUpdate, state.isOnline]);

  return <></>;
};

export default NewAppVersionListener;
