'use client';

import React, { FC, JSX, useCallback, useEffect, useState } from 'react';
import { useI18n } from '@/hooks/useI18n';
import { toast } from 'sonner';

interface PWAUpdateState {
  updateAvailable: boolean;
  isUpdating: boolean;
  isOnline: boolean;
  lastUpdateCheck: Date | null;
}

interface PWAUpdateActions {
  checkForUpdate: () => Promise<void>;
  installUpdate: () => Promise<void>;
  skipUpdate: () => void;
  clearCache: () => Promise<void>;
}

const NewAppVersionListener: FC = (): JSX.Element => {
  const { t } = useI18n();

  const [state, setState] = useState<PWAUpdateState>({
    updateAvailable: false,
    isUpdating: false,
    isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
    lastUpdateCheck: null,
  });

  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(null);
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);

  // Clear all caches
  const clearCache = useCallback(async (): Promise<void> => {
    if ('caches' in window) {
      try {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map(cacheName => caches.delete(cacheName)));
        console.log('All caches cleared');
      } catch (error) {
        // send to BE report
        console.error('Failed to clear caches:', error);
      }
    }
  }, []);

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

  // Handle controller change
  const handleControllerChange = useCallback(() => {
    console.log('Controller changed - update completed');
    setState(prev => ({
      ...prev,
      isUpdating: false,
      updateAvailable: false,
    }));

    // Show success message and reload
    toast.success(t('update.updateComplete'));

    // Remove the event listener to prevent multiple calls
    navigator.serviceWorker.removeEventListener('controllerchange', handleControllerChange);

    // Reload the page to use the new service worker
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  }, [t]);

  // Install the waiting update
  const installUpdate = useCallback(async (): Promise<void> => {
    if (!waitingWorker) return;

    setState(prev => ({ ...prev, isUpdating: true }));

    try {
      // Clear old caches before updating
      await clearCache();

      // Add controller change listener before sending skip waiting message
      if (navigator.serviceWorker.controller) {
        console.log('Adding controllerchange listener...');
        navigator.serviceWorker.addEventListener('controllerchange', handleControllerChange);
      }

      // Tell the waiting service worker to skip waiting
      console.log('Sending SKIP_WAITING message...');
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });

    } catch (error) {
      console.error('Update installation failed:', error);
      setState(prev => ({ ...prev, isUpdating: false }));
      toast.error(t('update.updateFailed'));
      // Remove listener on error
      navigator.serviceWorker.removeEventListener('controllerchange', handleControllerChange);
    }
  }, [waitingWorker, clearCache, t, handleControllerChange]);

  // Skip the current update
  const skipUpdate = useCallback((): void => {
    setState(prev => ({ ...prev, updateAvailable: false }));
    setWaitingWorker(null);
    toast.dismiss();
  }, []);

  // Handle online/offline status
  useEffect(() => {
    const handleOnline = () => {
      setState(prev => ({ ...prev, isOnline: true }));
      void checkForUpdate();
    };

    const handleOffline = () => {
      setState(prev => ({ ...prev, isOnline: false }));
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);

      return () => {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
      };
    }
  }, [checkForUpdate]);

  // Service Worker registration and update detection
  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(reg => {
        setRegistration(reg);

        console.log({ waiting: reg.waiting });

        // Check for waiting service worker
        if (reg.waiting) {
          setWaitingWorker(reg.waiting);
          setState(prev => ({ ...prev, updateAvailable: true }));
        }

        // Listen for new service worker
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;

          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                setWaitingWorker(newWorker);
                setState(prev => ({ ...prev, updateAvailable: true }));

                // Show update notification
                toast.info(t('update.newVersionAvailable'), {
                  duration: 60 * 1000,
                  action: {
                    label: t('update.updateNow'),
                    onClick: installUpdate,
                  },
                });
              }
            });
          }
        });
      });

      // Listen for service worker updates
      navigator.serviceWorker.addEventListener('message', event => {
        if (event.data && event.data.type === 'CACHE_UPDATED') {
          console.log('Client: message CACHE_UPDATED');

          setState(prev => ({ ...prev, lastUpdateCheck: new Date() }));
        }
      });
    }
  }, [t, installUpdate]);

  // Auto-check for updates periodically
  useEffect(() => {
    if (!state.isOnline) return;

    const interval = setInterval(() => {
      void checkForUpdate();
    }, 60 * 1000); // Check every 1 minute

    return () => clearInterval(interval);
  }, [checkForUpdate, state.isOnline]);

  // Check for updates on focus
  useEffect(() => {
    const handleFocus = () => {
      if (state.isOnline) {
        void checkForUpdate();
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('focus', handleFocus);
      return () => window.removeEventListener('focus', handleFocus);
    }
  }, [checkForUpdate, state.isOnline]);

  // Check for updates when app becomes visible (tab focus)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden && state.isOnline) {
        void checkForUpdate();
      }
    };

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibilityChange);
      return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }
  }, [checkForUpdate, state.isOnline]);

  // Version check on app start
  useEffect(() => {
    if (state.isOnline && !state.lastUpdateCheck) {
      // Small delay to ensure app is fully loaded
      setTimeout(() => {
        void checkForUpdate();
      }, 2000);
    }
  }, [checkForUpdate, state.isOnline, state.lastUpdateCheck]);

  // Cleanup controller change listener on unmount
  useEffect(() => {
    return () => {
      if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener('controllerchange', handleControllerChange);
      }
    };
  }, [handleControllerChange]);

  // useEffect(() => {
  //   if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  //     navigator.serviceWorker.ready.then(registration => {
  //       registration.addEventListener('updatefound', () => {
  //         const newWorker = registration.installing;
  //
  //         newWorker?.addEventListener('statechange', () => {
  //           if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
  //             toast.error(t('update.newVersionAvailable'), {
  //               duration: 60 * 1000,
  //               action: {
  //                 label: t('common.update'),
  //                 onClick: () => location.reload(true),
  //               },
  //             });
  //           }
  //         });
  //       });
  //     });
  //   }
  // }, []);

  return <></>;
};

export default NewAppVersionListener;
