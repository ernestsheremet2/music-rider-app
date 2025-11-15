'use client';

import React, { FC, JSX, useEffect } from 'react';
import { toast } from 'sonner';
import { useI18n } from '@/hooks/useI18n';
import { useRouter } from 'next/navigation';

const NewAppVersionListener: FC = (): JSX.Element => {
  const router = useRouter();
  const { t } = useI18n();

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(registration => {
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;

          newWorker?.addEventListener('statechange', () => {
            if (newWorker.state === 'installed') {
              toast.error(t('newVersionAvailable'), {
                action: {
                  label: t('common.update'),
                  onClick: () => router.refresh(),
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
