'use client';

import React from 'react';
import { ListSectionProps } from '@/types/old_types';
import { useI18n } from '@/hooks/use-i18n';
import { Button } from '@/components/ui/button';
import { PencilIcon, Plus } from 'lucide-react';
import ListItem from '@/components/elements/list-section/list-item';

// Map action types to Lucide icons
const actionIconMap = {
  add: Plus,
  edit: PencilIcon,
} as const;

export const ListSection = ({
  data,
  title,
  actionType = 'add',
  handlerPressAction,
  handlerPressItem,
  selectedIndexes = [],
}: ListSectionProps) => {
  const { t } = useI18n();

  const ActionIcon = actionIconMap[actionType];

  //

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        {title && <h3 className="text-lg font-semibold">{title}</h3>}
        <div className="flex-1" />

        {handlerPressAction && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handlerPressAction}
            className="text-muted-foreground hover:text-foreground"
          >
            <ActionIcon className="w-5 h-5" />
          </Button>
        )}
      </div>

      <div className="flex flex-col gap-y-4 bg-background">
        {!!data?.length ? (
          data.map((item, index) => (
            <ListItem
              key={item.id || index}
              item={item}
              isSelected={selectedIndexes.includes(index)}
              onPress={() => handlerPressItem?.(index)}
            />
          ))
        ) : (
          <div className="text-center py-8 text-muted-foreground">{t('common.noElements')}</div>
        )}
      </div>
    </>
  );
};
