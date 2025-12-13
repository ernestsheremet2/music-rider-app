import React, { FC, JSX } from 'react';
import { useI18n } from '@/hooks/use-i18n';
import { entityRelationsBuilder } from '@/helpers/entity-relations';
import { TagsKey } from '@/data/old-structure/tags';
import { TypographyH3, TypographyList } from '@/components/ui/typography';
import { locale } from '@/helpers/locale';
import { Card } from '@/components/ui/card';

interface EquipmentSectionProps {
  title: string;
  tags: TagsKey[];
  excludeTags?: TagsKey[];
  isNumeric?: boolean;
}

const EquipmentSection: FC<EquipmentSectionProps> = ({
  title,
  tags,
  excludeTags,
  isNumeric,
}): JSX.Element => {
  const { t } = useI18n();

  const { findEquipmentsGyTags } = entityRelationsBuilder({
    onlyActiveChains: true,
    onlyWithMusicians: true,
  });

  const foundEquipment = findEquipmentsGyTags(tags, excludeTags);

  if (!foundEquipment.length) {
    return <></>;
  }

  const listItems = foundEquipment.map(
    e =>
      `${locale(e.name)}
          ${e.descr || ''}
          ${Number(e.count) > 1 ? `x ${e.count}${t('common.items')}` : ''}`,
  );

  return (
    <Card>
      <TypographyH3>{title}</TypographyH3>
      <TypographyList items={listItems} ordered={isNumeric} />
    </Card>
  );
};

export default EquipmentSection;
