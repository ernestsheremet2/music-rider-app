'use client';

import React, { FC, JSX, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { p } from '@/global/routes';

const Page: FC = (): JSX.Element => {
  const router = useRouter();

  // TODO rewrite via server next.js redirects
  useEffect(() => {
    router.replace(p('/riders/export/document/'));
  }, []);

  return <></>;
};

export default Page;
