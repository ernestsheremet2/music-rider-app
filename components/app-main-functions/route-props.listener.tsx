'use client';

import React, { FC, JSX, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { PathProps, PathPropsWithChildren } from '@/types/route-types';
import { AppPaths } from '@/global/routes';
import { omit } from 'es-toolkit';

const RoutePropsListener: FC = (): JSX.Element => {
  const pathname = usePathname();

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
      console.log(omit(routeProps, ['children']));
    }
  }, [pathname]);

  return <></>;
};

export default RoutePropsListener;
