import { TagsKey } from '@/data/old-structure/tags';
import { entityRelationsBuilder } from '@/helpers/entity-relations';
import { locale } from '@/helpers/locale';
import { useI18n } from '@/hooks/use-i18n';

export const useGetEquipmentHtmlListByTags = ({
  title,
  tags,
  excludeTags,
  isNumeric,
}: {
  title: string;
  tags: TagsKey[];
  excludeTags?: TagsKey[];
  isNumeric?: boolean;
}) => {
  const { t } = useI18n();

  const { findEquipmentsGyTags } = entityRelationsBuilder({
    onlyActiveChains: true,
    onlyWithMusicians: true,
  });

  const foundEquipment = findEquipmentsGyTags(tags, excludeTags);

  if (!foundEquipment.length) {
    return '';
  }

  return `
    ${getHtmlSubtitle(title)}

    ${isNumeric ? `<ol>` : `<ul>`}
      ${foundEquipment
        .map(
          e => `
        <li>
          ${locale(e.name)}
          ${e.descr || ''}
          ${Number(e.count) > 1 ? `x ${e.count}${t('common.items')}` : ''}
        </li>
      `,
        )
        .join('')}
    ${isNumeric ? `</ol>` : `</ul>`}
  `;
};

export const getHtmlTitle = (title: string) => `<h3>${title}</h3>`;

export const getHtmlSubtitle = (title: string) => `<h4>${title}</h4>`;
