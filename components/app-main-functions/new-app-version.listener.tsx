'use client';

import React, { FC, JSX, useEffect } from 'react';
import { toast } from 'sonner';
import { useI18n } from '@/hooks/useI18n';

const NewAppVersionListener: FC = (): JSX.Element => {
  const { t } = useI18n();

  // usePWAUpdate();

  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(registration => {
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;

          newWorker?.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              toast.error(t('update.newVersionAvailable'), {
                duration: 60 * 1000,
                action: {
                  label: t('common.update'),
                  onClick: () => location.reload(true),
                },
              });
            }
          });
        });
      });
    }
  }, []);

  return <></>;
};

export default NewAppVersionListener;
