'use client';

import { usePathname } from 'next/navigation';
import { AppPaths } from '@/global/routes';

export const useGetRouteProps = () => {
  const pathname = usePathname();

  const keys = pathname.split('/').filter(Boolean);

  console.log(keys);

  console.log(AppPaths[keys[0]].children[keys[1]]);
};
