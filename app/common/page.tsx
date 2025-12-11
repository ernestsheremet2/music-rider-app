'use client';

import React, { FC, JSX, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { p } from '@/global/routes';

const Page: FC = (): JSX.Element => {
  const router = useRouter();

  // TODO rewrite via server next.js redirects
  useEffect(() => {
    router.replace(p('/common/settings/'));
  }, []);

  return <></>;
};

export default Page;
