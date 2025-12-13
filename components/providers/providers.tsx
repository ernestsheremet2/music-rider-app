'use client';

import React, { FC, JSX, ReactNode } from 'react';
import { LocaleProvider } from '@/components/providers/locale-provider';
import { Provider } from 'react-redux';
import store from '@/redux/store/store';
import { ErrorBoundary } from '@/components/error-boundary';

interface ProvidersProps {
  children: ReactNode;
}

const Providers: FC<ProvidersProps> = ({ children }): JSX.Element => {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <LocaleProvider>{children}</LocaleProvider>
      </Provider>
    </ErrorBoundary>
  );
};

export default Providers;
