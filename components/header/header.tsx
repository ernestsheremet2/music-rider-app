import React, { FC, JSX } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { TypographyH3 } from '@/components/ui/typography';

const Header: FC = (): JSX.Element => {
  return (
    <div className={'relative bg-primary h-22 w-full pb-7'}>
      <div className={'h-full flex flex-row justify-between items-center px-8 text-white'}>
        <Avatar>
          <AvatarImage src="/avatars/03.png" />
          <AvatarFallback>OM</AvatarFallback>
        </Avatar>

        <TypographyH3>Page title</TypographyH3>

        <div className={'min-w-8'} />
      </div>

      <div className={'absolute bg-white w-full -bottom-1 h-8 rounded-t-4xl'} />
    </div>
  );
};

export default Header;
