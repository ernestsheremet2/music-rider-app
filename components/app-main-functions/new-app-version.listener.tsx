'use client';

import React, { FC, JSX, useCallback, useEffect, useState } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import { getIsOnline } from '@/redux/selectors/appStateSelectors';
import { updateAppState } from '@/redux/slices/appStateSlice';

interface NewUpdateListenerProps {
  registration: ServiceWorkerRegistration;
}

const NewUpdateListener: FC<NewUpdateListenerProps> = ({ registration }): JSX.Element => {
  console.log('NewUpdateListener mounted');
  const dispatch = useDispatch();

  const checkForUpdate = async (): Promise<void> => {
    console.log('Client: check for update');

    try {
      await registration.update();

      dispatch(updateAppState({ lastUpdateCheck: new Date() }));
    } catch (error) {
      console.error('Update check failed:', error);
    }
  };

  //

  useEffect(() => {
    const interval = setInterval(() => checkForUpdate, 60 * 1000); // Check every 1 minute

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleFocus = () => {
      if (!document.hidden) {
        void checkForUpdate();
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('focus', handleFocus);
      document.addEventListener('visibilitychange', handleFocus);
      return () => {
        window.removeEventListener('focus', handleFocus);
        document.removeEventListener('visibilitychange', handleFocus);
      };
    }
  }, []);

  return <></>;
};

const NewUpdateNotification: FC = (): JSX.Element => {
  console.log('NewUpdateNotification mounted');
  const { t } = useI18n();

  const showUpdateNotification = useCallback(() => {
    toast.info(t('update.newVersionAvailable'), {
      duration: 60 * 1000,
      action: {
        label: t('common.update'),
        onClick: () => window.location.reload(),
      },
    });
  }, [t]);

  useEffect(() => {
    if (navigator.serviceWorker.controller) {
      console.log('Adding controllerchange listener...');
      navigator.serviceWorker.addEventListener('controllerchange', showUpdateNotification);
    }

    return () => {
      console.log('Remove controllerchange listener...');
      navigator.serviceWorker.removeEventListener('controllerchange', showUpdateNotification);
    };
  }, [showUpdateNotification]);

  return <></>;
};

const NewAppVersionListener: FC = (): JSX.Element => {
  console.log('NewAppVersionListener mounted');

  const dispatch = useDispatch();
  const isOnline = useSelector(getIsOnline);
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);

  console.log({ isOnline, registration });

  const setOnline = () => dispatch(updateAppState({ isOnline: true }));
  const setOffline = () => dispatch(updateAppState({ isOnline: false }));

  useEffect(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;

    navigator.serviceWorker.ready.then(reg => {
      setRegistration(reg);
    });
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', setOnline);
      window.addEventListener('offline', setOffline);

      return () => {
        window.removeEventListener('online', setOnline);
        window.removeEventListener('offline', setOffline);
      };
    }
  }, []);

  return registration && isOnline ? (
    <>
      <NewUpdateListener registration={registration} />
      <NewUpdateNotification />
    </>
  ) : (
    <></>
  );
};

export default NewAppVersionListener;
