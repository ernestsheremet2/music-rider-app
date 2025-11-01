import React, { FC, JSX } from 'react';
import RoutePropsListener from '@/components/app-main-functions/route-props.listener';
import StorageKeysListener from '@/components/app-main-functions/storage-keys-listener';

const AppMainFunctions: FC = (): JSX.Element => {
  return (
    <>
      <StorageKeysListener />
      <RoutePropsListener />
    </>
  );
};

export default AppMainFunctions;
