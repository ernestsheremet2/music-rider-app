'use client';

import React, { FC, JSX } from 'react';
import { useI18n } from '@/hooks/use-i18n';
import { tags } from '@/data/old-structure/tags';
import EquipmentSection from '@/app/riders/export/components/equipment-section';

const Page: FC = (): JSX.Element => {
  const { t } = useI18n();

  return (
    <div className={'container flex flex-col gap-y-4'}>
      <EquipmentSection title={t('microphones')} tags={[tags.microphone]} />

      <EquipmentSection
        title={t('backline')}
        tags={[tags.drumkit, tags.backline]}
        excludeTags={[tags.extra]}
      />

      <EquipmentSection title={t('extras')} tags={[tags.extra]} />

      <EquipmentSection title={t('other')} tags={[tags.stand, tags.cable, tags.di_box]} />
    </div>
  );
};

export default Page;
