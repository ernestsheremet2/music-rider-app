import React, { FC, JSX } from 'react';
import { LanguageSelector } from '@/components/elements/language-selector/language-selector';
import { Card } from '@/components/ui/card';

const Page: FC = (): JSX.Element => {
  return (
    <div className={'container flex flex-col gap-y-4'}>
      <Card>
        <LanguageSelector />
      </Card>
    </div>
  );
};

export default Page;
