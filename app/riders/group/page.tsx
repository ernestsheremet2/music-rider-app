'use client';

import EmptyPage from '@/components/empty-page';
import React, { FC, JSX } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useGetRouteProps } from '@/hooks/use-get-route-props';

const Page: FC = (): JSX.Element => {
  // useGetRouteProps();

  return (
    <EmptyPage pageNameTransKey={'group.title'}>
      <div className="grid w-full max-w-sm items-center gap-3">
        <Label htmlFor="groupName">Group Name</Label>
        <Input id="groupName" type="file" />
      </div>
    </EmptyPage>
  );
};

export default Page;
