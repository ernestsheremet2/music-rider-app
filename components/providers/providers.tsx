'use client';

import React, { FC, JSX } from 'react';
import { LocaleProvider } from '@/components/providers/locale-provider';
import { Provider } from 'react-redux';
import store from '@/redux/store/store';

interface ProvidersProps {
  children: React.ReactNode;
}

const Providers: FC<ProvidersProps> = ({ children }): JSX.Element => {
  return (
    <Provider store={store}>
      <LocaleProvider>{children}</LocaleProvider>
    </Provider>
  );
};

export default Providers;
