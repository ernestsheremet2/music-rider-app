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

const UpdateChecker: FC<NewUpdateListenerProps> = ({ registration }): JSX.Element => {
  const dispatch = useDispatch();
  let interval: NodeJS.Timeout;

  const checkForUpdate = async () => {
    try {
      console.log('Client: check for update');

      await registration.update();
      dispatch(updateAppState({ lastUpdateCheck: new Date().toISOString() }));
    } catch (error) {
      console.error('Update check failed:', error);
    }
  };

  const setIntervalChecker = async (): Promise<void> => {
    clearInterval(interval);
    await checkForUpdate();

    interval = setInterval(checkForUpdate, 60 * 1000);
  };

  //

  useEffect(() => {
    void setIntervalChecker();

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleFocus = () => {
      if (!document.hidden) void setIntervalChecker();
    };

    document.addEventListener('visibilitychange', handleFocus);
    return () => document.removeEventListener('visibilitychange', handleFocus);
  }, []);

  return <></>;
};

//

const UpdateNotification: FC = (): JSX.Element => {
  console.log('UpdateNotification mounted!');

  const { t } = useI18n();

  const showUpdateNotification = useCallback(() => {
    console.log('showUpdateNotification running');
    toast.info(t('update.newVersionAvailable'), {
      duration: 60 * 1000,
      action: {
        label: t('common.update'),
        onClick: () => window.location.reload(),
      },
    });
  }, [t]);

  useEffect(() => {
    console.log('UpdateNotification useEffect running');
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

//

const NewAppVersionListener: FC = (): JSX.Element => {
  const dispatch = useDispatch();
  const isOnline = useSelector(getIsOnline);
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);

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
      <UpdateChecker registration={registration} />
      <UpdateNotification />
    </>
  ) : (
    <></>
  );
};

export default NewAppVersionListener;
