'use client';

import React, { FC, JSX, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { PathProps, PathPropsWithChildren } from '@/types/route-types';
import { AppPaths } from '@/global/routes';
import { omit } from 'es-toolkit';
import { useDispatch } from 'react-redux';
import { updatePageProps } from '@/redux/slices/dynamic-app-state-slice';

const RoutePropsListener: FC = (): JSX.Element => {
  const pathname = usePathname();
  const dispatch = useDispatch();

  useEffect(() => {
    const keys = pathname.split('/').filter(Boolean);
    let routeProps: Partial<PathPropsWithChildren> | null = null;

    if (keys.length) {
      keys.map(key => {
        if (!routeProps) {
          routeProps = AppPaths[key as keyof typeof AppPaths] as PathPropsWithChildren;
        } else if (routeProps.children) {
          routeProps = routeProps.children[key] as PathPropsWithChildren;
        } else {
          throw new Error(`Path ${pathname} has no props at AppPaths`);
        }
      });
    } else {
      routeProps = AppPaths.main;
    }

    if (routeProps) {
      dispatch(updatePageProps(omit(routeProps, ['children'])));
      // console.log(omit(routeProps, ['children']));
    }
  }, [pathname]);

  return <></>;
};

export default RoutePropsListener;
