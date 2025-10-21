'use client';

import React, { useEffect, useState } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/lib/i18n';

interface LocaleProviderProps {
  children: React.ReactNode;
}

export const LocaleProvider: React.FC<LocaleProviderProps> = ({ children }) => {
  // TODO: move to redux
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Wait for i18n to initialize
    const checkInitialization = () => {
      if (i18n.isInitialized) {
        setIsInitialized(true);
      } else {
        // Check again after a short delay
        setTimeout(checkInitialization, 50);
      }
    };

    checkInitialization();
  }, []);

  // Show loading state while i18n initializes TODO: change loader for my
  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <I18nextProvider i18n={i18n}>
      {children}
    </I18nextProvider>
  );
};
