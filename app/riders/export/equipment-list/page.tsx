'use client';

import { getHtmlTitle, useGetEquipmentHtmlListByTags } from '@/helpers/generate-html-helpers';
import React, { FC, JSX } from 'react';
import { useI18n } from '@/hooks/use-i18n';
import { tags } from '@/data/old-structure/tags';
import { Card } from '@/components/ui/card';

const Page: FC = (): JSX.Element => {
  const { t } = useI18n();

  const htmlMicrophones = `
    ${useGetEquipmentHtmlListByTags({
      title: t('microphones'),
      tags: [tags.microphone],
    })}
  `;

  // Rule in admin: tag 'extra' can't be with 'drums', 'backline', 'amp' and other equipment tags
  const htmlBackline = `
    ${useGetEquipmentHtmlListByTags({
      title: t('backline'),
      tags: [tags.drumkit, tags.backline],
      excludeTags: [tags.extra],
    })}
  `;

  const htmlExtras = `
    ${useGetEquipmentHtmlListByTags({
      title: t('extras'),
      tags: [tags.extra],
    })}
  `;

  const htmlOther = `
    ${useGetEquipmentHtmlListByTags({
      title: t('other'),
      tags: [tags.stand, tags.cable, tags.di_box],
    })}
  `;

  const html = `
    <div>
      ${getHtmlTitle(t('allNeeds'))}
      ${htmlMicrophones}
      ${htmlBackline}
      ${htmlExtras}
      ${htmlOther}
    </div>
  `;

  return (
    <div className={'container flex flex-col gap-y-4'}>
      <Card>
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </Card>
    </div>
  );
};

export default Page;
