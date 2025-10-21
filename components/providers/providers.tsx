import React, { FC, JSX } from 'react';
import { LocaleProvider } from '@/components/providers/locale-provider';

interface ProvidersProps {
  children: React.ReactNode;
}

const Providers: FC<ProvidersProps> = ({ children }): JSX.Element => {
  return <LocaleProvider>{children}</LocaleProvider>;
};

export default Providers;
