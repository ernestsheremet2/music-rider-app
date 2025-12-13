import React, { FC, JSX } from 'react';
import { TypographyH4, TypographyP } from '@/components/ui/typography';
import { GroupMember } from '@/types/old_types';

const ContactCard: FC<{ title: string; member: GroupMember }> = ({
  title,
  member,
}): JSX.Element => {
  return (
    <>
      <TypographyH4>{title}</TypographyH4>
      <TypographyP>{member.fullName}</TypographyP>
      <TypographyP>{member.phone}</TypographyP>
      <TypographyP>{member.email}</TypographyP>
    </>
  );
};

export default ContactCard;
