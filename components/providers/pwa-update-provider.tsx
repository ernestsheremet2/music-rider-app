'use client';

import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { usePWAUpdate } from '@/hooks/usePWAUpdate';
import { UpdateNotification } from '@/components/update-notification/update-notification';

interface PWAUpdateContextType {
  updateAvailable: boolean;
  isUpdating: boolean;
  isOnline: boolean;
  lastUpdateCheck: Date | null;
  checkForUpdate: () => Promise<void>;
  installUpdate: () => Promise<void>;
  skipUpdate: () => void;
  clearCache: () => Promise<void>;
}

const PWAUpdateContext = createContext<PWAUpdateContextType | null>(null);

export const usePWAUpdateContext = (): PWAUpdateContextType => {
  const context = useContext(PWAUpdateContext);
  if (!context) {
    throw new Error('usePWAUpdateContext must be used within PWAUpdateProvider');
  }
  return context;
};

interface PWAUpdateProviderProps {
  children: ReactNode;
  showCompactNotification?: boolean;
  autoCheckInterval?: number; // in milliseconds
}

export const PWAUpdateProvider: React.FC<PWAUpdateProviderProps> = ({
  children,
  showCompactNotification = true,
  autoCheckInterval = 30 * 60 * 1000, // 30 minutes
}) => {
  const updateState = usePWAUpdate();
  const { isOnline, checkForUpdate, lastUpdateCheck } = updateState;

  // Enhanced auto-check with configurable interval
  // useEffect(() => {
  //   if (!isOnline) return;
  //
  //   const interval = setInterval(() => {
  //     void checkForUpdate();
  //   }, autoCheckInterval);
  //
  //   return () => clearInterval(interval);
  // }, [checkForUpdate, isOnline, autoCheckInterval]);

  // Check for updates when app becomes visible (tab focus)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden && isOnline) {
        void checkForUpdate();
      }
    };

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibilityChange);
      return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }
  }, [checkForUpdate, isOnline]);

  // Version check on app start
  useEffect(() => {
    if (isOnline && !lastUpdateCheck) {
      // Small delay to ensure app is fully loaded
      setTimeout(() => {
        void checkForUpdate();
      }, 2000);
    }
  }, [checkForUpdate, isOnline, lastUpdateCheck]);

  return (
    <PWAUpdateContext.Provider value={updateState}>
      {children}
      {showCompactNotification && <UpdateNotification compact />}
    </PWAUpdateContext.Provider>
  );
};
