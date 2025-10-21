import EmptyPage from '@/components/empty-page';
import React, { FC, JSX } from 'react';
import TemplateCard from '@/app/riders/group/componants/template-card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const Page: FC = (): JSX.Element => {
  return (
    <EmptyPage pageName={'Group'}>
      <div className="grid w-full max-w-sm items-center gap-3">
        <Label htmlFor="groupName">Group Name</Label>
        <Input id="groupName" type="file" />
      </div>
    </EmptyPage>
  );
};

export default Page;
