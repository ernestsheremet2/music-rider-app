import BottomTab from '@/components/bottom-tab/bottom-tab';
import React, { FC, JSX } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }): JSX.Element => {
  return (
    <>
      <BottomTab />
      {children}
    </>
  );
};

export default Layout;
