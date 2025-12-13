import React, { FC, JSX } from 'react';
import RoutePropsListener from '@/components/app-main-functions/route-props.listener';
import StorageKeysListener from '@/feature/storage/storage-keys-listener';
import NewAppVersionListener from '@/components/app-main-functions/new-app-version.listener';
import ResizeListener from '@/components/app-main-functions/resize-llistener';

const AppMainFunctions: FC = (): JSX.Element => {
  return (
    <>
      <StorageKeysListener />
      <RoutePropsListener />
      <ResizeListener />
      {process.env.NODE_ENV === 'production' && <NewAppVersionListener />}
    </>
  );
};

export default AppMainFunctions;
